from pydantic import BaseModel
from datetime import date
from typing import Optional, List

class ForecastRequest(BaseModel):
    product_id: int
    store_id: int
    periods: int = 30
    model_type: str = "auto"  # auto, arima, prophet, ensemble

class ForecastResponse(BaseModel):
    product_id: int
    store_id: int
    forecast_dates: List[date]
    predicted_demand: List[float]
    lower_bounds: List[float]
    upper_bounds: List[float]
    model_used: str
    accuracy: float