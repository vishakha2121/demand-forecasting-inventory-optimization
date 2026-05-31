from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from app.database import Base

class Product(Base):
    __tablename__ = "products"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, default="General")
    sku = Column(String, unique=True, nullable=False)
    unit_price = Column(Float, default=0.0)
    lead_time_days = Column(Integer, default=7)
    holding_cost_percent = Column(Float, default=0.25)
    created_at = Column(DateTime(timezone=True), server_default=func.now())