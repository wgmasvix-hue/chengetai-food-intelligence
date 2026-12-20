from fastapi.testclient import TestClient

from app.main import app


def test_health_endpoint():
    with TestClient(app) as client:
        response = client.get("/healthz")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_platform_metadata():
    with TestClient(app) as client:
        response = client.get("/api/v1/platform")
    assert response.status_code == 200
    assert response.json()["country"] == "ZW"
    assert response.json()["timezone"] == "Africa/Harare"
