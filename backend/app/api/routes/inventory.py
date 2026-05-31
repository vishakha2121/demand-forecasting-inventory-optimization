from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.optimization.inventory_optimizer import InventoryOptimizer

router = APIRouter()
optimizer = InventoryOptimizer()

@router.get("/optimize/{product_id}/{store_id}")
def optimize_inventory(product_id: int, store_id: int, db: Session = Depends(get_db)):
    result = optimizer.calculate_optimal_inventory(product_id, store_id, db)
    return result