import os
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse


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
    docs_url="/docs" if os.getenv("APP_ENV", "development") != "production" else None,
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
