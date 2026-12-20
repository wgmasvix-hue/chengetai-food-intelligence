from datetime import datetime, timezone
from typing import Any

import httpx

OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"
NASA_POWER_URL = "https://power.larc.nasa.gov/api/temporal/daily/point"


class ProviderUnavailable(RuntimeError):
    pass


async def _get_json(url: str, params: dict[str, Any]) -> dict[str, Any]:
    try:
        async with httpx.AsyncClient(timeout=httpx.Timeout(12.0, connect=4.0)) as client:
            response = await client.get(url, params=params, headers={"Accept": "application/json"})
            response.raise_for_status()
            payload = response.json()
            if not isinstance(payload, dict):
                raise ProviderUnavailable("Provider returned an unexpected response")
            return payload
    except (httpx.HTTPError, ValueError) as exc:
        raise ProviderUnavailable("External weather provider is temporarily unavailable") from exc


async def forecast(latitude: float, longitude: float, days: int = 7) -> dict[str, Any]:
    raw = await _get_json(OPEN_METEO_URL, {
        "latitude": latitude,
        "longitude": longitude,
        "current": "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
        "daily": "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max",
        "forecast_days": days,
        "timezone": "Africa/Harare",
    })
    return {
        "provider": "Open-Meteo",
        "source_url": "https://open-meteo.com/",
        "licence": "CC BY 4.0; attribution required; commercial API terms must be confirmed",
        "retrieved_at": datetime.now(timezone.utc).isoformat(),
        "location": {"latitude": latitude, "longitude": longitude, "timezone": raw.get("timezone")},
        "current_units": raw.get("current_units", {}),
        "current": raw.get("current"),
        "daily_units": raw.get("daily_units", {}),
        "daily": raw.get("daily"),
        "data_quality": "modelled_forecast",
        "disclaimer": "Forecast model output, not an observation from a Zimbabwe weather station. Check official warnings before safety-critical decisions.",
    }


async def climate_daily(latitude: float, longitude: float, start: str, end: str) -> dict[str, Any]:
    raw = await _get_json(NASA_POWER_URL, {
        "parameters": "T2M,T2M_MAX,T2M_MIN,PRECTOTCORR,ALLSKY_SFC_SW_DWN",
        "community": "AG",
        "longitude": longitude,
        "latitude": latitude,
        "start": start,
        "end": end,
        "format": "JSON",
    })
    properties = raw.get("properties", {})
    return {
        "provider": "NASA POWER",
        "source_url": "https://power.larc.nasa.gov/",
        "retrieved_at": datetime.now(timezone.utc).isoformat(),
        "location": {"latitude": latitude, "longitude": longitude},
        "parameter_metadata": properties.get("parameter", {}),
        "parameters": properties.get("parameter", {}),
        "geometry": raw.get("geometry"),
        "data_quality": "gridded_reanalysis_or_satellite_derived",
        "disclaimer": "NASA POWER gridded data are not a substitute for calibrated on-farm instruments or official local warnings.",
    }
