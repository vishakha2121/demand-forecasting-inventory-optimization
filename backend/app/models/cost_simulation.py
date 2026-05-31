from sqlalchemy import Column, Integer, Float, DateTime, String, JSON
from sqlalchemy.sql import func
from app.database import Base

class CostSimulation(Base):
    __tablename__ = "cost_simulations"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    scenario_data = Column(JSON)
    total_cost = Column(Float)
    holding_cost = Column(Float)
    ordering_cost = Column(Float)
    shortage_cost = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())