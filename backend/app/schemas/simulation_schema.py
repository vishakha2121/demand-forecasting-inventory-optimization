from pydantic import BaseModel
from typing import Dict, Optional

class SimulationRequest(BaseModel):
    product_id: int
    store_id: int
    parameters: Dict
    simulation_type: str = "cost"  # cost, demand, inventory

class SimulationResponse(BaseModel):
    simulation_id: int
    results: Dict
    total_cost: float
    recommendations: list