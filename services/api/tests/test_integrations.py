from app.integrations.catalog import PROVIDERS
from app.integrations.weather import forecast


def test_provider_catalog_does_not_claim_pending_sources_are_live():
    providers = {provider["id"]: provider for provider in PROVIDERS}
    assert providers["zmx"]["status"] == "authorised_api_access_pending"
    assert providers["faostat"]["status"] == "documented_api_not_yet_integrated"


def test_forecast_normalizes_provider_payload(monkeypatch):
    async def fake_get_json(url, params):
        assert url.startswith("https://api.open-meteo.com/")
        assert params["timezone"] == "Africa/Harare"
        return {
            "timezone": "Africa/Harare",
            "current_units": {"temperature_2m": "°C"},
            "current": {"temperature_2m": 25},
            "daily_units": {"precipitation_sum": "mm"},
            "daily": {"time": ["2026-12-20"], "precipitation_sum": [0.0]},
        }

    monkeypatch.setattr("app.integrations.weather._get_json", fake_get_json)
    import asyncio
    result = asyncio.run(forecast(-17.83, 31.05))
    assert result["provider"] == "Open-Meteo"
    assert result["current"]["temperature_2m"] == 25
    assert result["data_quality"] == "modelled_forecast"
