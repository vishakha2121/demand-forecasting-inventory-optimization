from sqlalchemy import Column, Integer, String, DateTime, JSON
from sqlalchemy.sql import func
from app.database import Base

class SimulationLog(Base):
    __tablename__ = "simulation_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    simulation_type = Column(String)
    parameters = Column(JSON)
    results = Column(JSON)
    created_at = Column(DateTime(timezone=True), server_default=func.now())