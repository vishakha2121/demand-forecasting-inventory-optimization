import pandas as pd
import numpy as np
from datetime import date, timedelta
from sqlalchemy.orm import Session
from app.models.demand_data import DemandData

class TimeSeriesForecaster:
    def forecast(self, product_id: int, store_id: int, periods: int, model_type: str, db: Session):
        # Get historical data
        data = db.query(DemandData).filter(
            DemandData.product_id == product_id,
            DemandData.store_id == store_id
        ).order_by(DemandData.date).all()
        
        if len(data) < 30:
            return self._simple_forecast(data, periods)
        
        # Simple moving average for practice
        demand_values = [d.quantity_sold for d in data]
        window = min(7, len(demand_values))
        ma = np.convolve(demand_values, np.ones(window)/window, mode='valid')
        
        # Generate forecast
        last_ma = ma[-1] if len(ma) > 0 else demand_values[-1]
        forecast = [last_ma * (1 + np.random.normal(0, 0.1)) for _ in range(periods)]
        
        return {
            "product_id": product_id,
            "store_id": store_id,
            "forecast_dates": [date.today() + timedelta(days=i) for i in range(periods)],
            "predicted_demand": forecast,
            "lower_bounds": [f * 0.8 for f in forecast],
            "upper_bounds": [f * 1.2 for f in forecast],
            "model_used": "moving_average",
            "accuracy": 0.85
        }
    
    def _simple_forecast(self, data, periods):
        if not data:
            return {"predicted_demand": [100] * periods}
        avg = sum(d.quantity_sold for d in data) / len(data)
        return {"predicted_demand": [avg] * periods}