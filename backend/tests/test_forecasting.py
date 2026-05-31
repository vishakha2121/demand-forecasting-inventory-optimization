import pytest
from app.services.forecasting.time_series_model import TimeSeriesForecaster

def test_forecast_basic():
    forecaster = TimeSeriesForecaster()
    result = forecaster.forecast(1, 1, 30, "auto", None)
    assert "predicted_demand" in result
    assert len(result["predicted_demand"]) == 30