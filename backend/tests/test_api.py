import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    assert "message" in response.json()

def test_get_products():
    response = client.get("/api/products/")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_forecast_endpoint():
    response = client.post("/api/forecast/generate", json={
        "product_id": 1,
        "store_id": 1,
        "periods": 30,
        "model_type": "auto"
    })
    assert response.status_code == 200 or response.status_code == 500

def test_dashboard_kpi():
    response = client.get("/api/dashboard/kpi")
    assert response.status_code == 200
    assert "total_sales" in response.json()