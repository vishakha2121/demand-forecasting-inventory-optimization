from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from app.database import Base

class Store(Base):
    __tablename__ = "stores"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    location = Column(String)
    city = Column(String)
    state = Column(String)
    store_type = Column(String)
    area_sqft = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())