from sqlalchemy import Column, Integer, Float, DateTime, Date, ForeignKey
from sqlalchemy.sql import func
from app.database import Base

class DemandData(Base):
    __tablename__ = "demand_data"
    
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    store_id = Column(Integer, ForeignKey("stores.id"))
    date = Column(Date, nullable=False)
    quantity_sold = Column(Integer, default=0)
    revenue = Column(Float, default=0.0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())