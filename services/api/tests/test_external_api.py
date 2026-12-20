from fastapi.testclient import TestClient

from app.main import app


def test_weather_endpoint_uses_normalized_provider_data(monkeypatch):
    async def fake_forecast(latitude, longitude, days):
        return {"provider": "Open-Meteo", "current": {"temperature_2m": 24}, "data_quality": "modelled_forecast"}

    monkeypatch.setattr("app.main.forecast", fake_forecast)
    with TestClient(app) as client:
        response = client.get("/api/v1/weather/forecast?latitude=-17.83&longitude=31.05")
    assert response.status_code == 200
    assert response.json()["provider"] == "Open-Meteo"
    assert response.json()["current"]["temperature_2m"] == 24


def test_weather_endpoint_rejects_invalid_coordinates():
    with TestClient(app) as client:
        response = client.get("/api/v1/weather/forecast?latitude=120&longitude=31")
    assert response.status_code == 422


def test_climate_endpoint_rejects_oversized_date_ranges():
    with TestClient(app) as client:
        response = client.get("/api/v1/climate/daily?latitude=-17.83&longitude=31.05&start=20260101&end=20260301")
    assert response.status_code == 422
