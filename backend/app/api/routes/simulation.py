from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.simulation.cost_simulation_engine import CostSimulationEngine
from app.schemas.simulation_schema import SimulationRequest

router = APIRouter()
simulator = CostSimulationEngine()

@router.post("/run")
def run_simulation(request: SimulationRequest, db: Session = Depends(get_db)):
    result = simulator.run_scenario(
        product_id=request.product_id,
        store_id=request.store_id,
        parameters=request.parameters,
        db=db
    )
    return result