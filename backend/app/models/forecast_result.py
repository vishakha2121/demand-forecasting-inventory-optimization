from sqlalchemy import Column, Integer, Float, DateTime, Date, String, ForeignKey, JSON
from sqlalchemy.sql import func
from app.database import Base

class ForecastResult(Base):
    __tablename__ = "forecast_results"
    
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    store_id = Column(Integer, ForeignKey("stores.id"))
    forecast_date = Column(Date, nullable=False)
    predicted_demand = Column(Float, default=0.0)
    lower_bound = Column(Float, default=0.0)
    upper_bound = Column(Float, default=0.0)
    model_used = Column(String)
    accuracy_score = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())