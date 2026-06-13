from fastapi.testclient import TestClient
from app.main import app
import pytest

client = TestClient(app)

def test_read_main():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to Gold Price Prediction API", "status": "healthy"}

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}

def test_prediction_endpoint():
    # Example input from notebook
    # SPX: 1447.160034, USO: 78.470001, SLV: 15.180000, EUR/USD: 1.471692 -> GLD: 84.860001
    payload = {
        "SPX": 1447.16,
        "USO": 78.47,
        "SLV": 15.18,
        "EUR/USD": 1.47
    }
    response = client.post("/api/v1/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "prediction" in data
    assert isinstance(data["prediction"], float)
    # The prediction should be reasonably close to 84.86
    assert 80 < data["prediction"] < 90

def test_invalid_input():
    payload = {
        "SPX": "invalid",
        "USO": 78.47
    }
    response = client.post("/api/v1/predict", json=payload)
    assert response.status_code == 422
