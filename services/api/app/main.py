import os
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from datetime import datetime\n\nfrom fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse\n\nfrom app.integrations.catalog import PROVIDERS\nfrom app.integrations.weather import ProviderUnavailable, climate_daily, forecast


def configured_origins() -> list[str]:
    raw = os.getenv("CORS_ORIGINS", "")
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    # External resources are registered here when database/queue adapters are added.
    yield


app = FastAPI(
    title="ChengetAi Zim API",
    version="0.1.0",
    description="Zimbabwe-first post-harvest operations and agricultural intelligence API.",
    docs_url="/docs" if os.getenv("APP_ENV", "production") == "development" else None,
    redoc_url=None,
    openapi_url="/openapi.json" if os.getenv("APP_ENV", "development") != "production" else None,
    lifespan=lifespan,
)

origins = configured_origins()
if origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
        allow_headers=["Authorization", "Content-Type", "Idempotency-Key", "If-Match"],
        max_age=600,
    )


@app.get("/healthz", include_in_schema=False)
async def healthz() -> JSONResponse:
    return JSONResponse({"status": "ok", "service": "chengetai-zim-api"})


@app.get("/readyz", include_in_schema=False)
async def readyz() -> JSONResponse:
    # Readiness must be extended to check PostgreSQL/queue before those dependencies
    # are introduced. Do not report dependency readiness until it is actually checked.
    return JSONResponse({"status": "ready", "checks": {"application": "ok"}})


@app.get("/api/v1/platform")
async def platform_info() -> dict[str, str]:
    return {
        "name": "ChengetAi Zim",
        "product": "AgroSave",
        "country": "ZW",
        "timezone": "Africa/Harare",
        "status": "foundation",
    }


@app.get("/api/v1/integrations")
async def integrations() -> dict[str, object]:
    return {"providers": PROVIDERS, "note": "A listed provider is not necessarily connected or licensed for production use."}


@app.get("/api/v1/weather/forecast")
async def weather_forecast(
    latitude: float = Query(ge=-90, le=90),
    longitude: float = Query(ge=-180, le=180),
    days: int = Query(default=7, ge=1, le=7),
) -> dict[str, object]:
    try:
        return await forecast(latitude, longitude, days)
    except ProviderUnavailable as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc


@app.get("/api/v1/climate/daily")
async def climate_history(
    latitude: float = Query(ge=-90, le=90),
    longitude: float = Query(ge=-180, le=180),
    start: str = Query(pattern=r"^\\d{8}$"),
    end: str = Query(pattern=r"^\\d{8}$"),
) -> dict[str, object]:
    try:
        start_date = datetime.strptime(start, "%Y%m%d").date()
        end_date = datetime.strptime(end, "%Y%m%d").date()
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="Dates must be valid YYYYMMDD values") from exc
    if end_date < start_date or (end_date - start_date).days > 31:
        raise HTTPException(status_code=422, detail="Date range must be ordered and no longer than 32 days")
    try:
        return await climate_daily(latitude, longitude, start, end)
    except ProviderUnavailable as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
