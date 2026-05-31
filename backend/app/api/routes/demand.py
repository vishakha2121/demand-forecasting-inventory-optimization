from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from datetime import date, timedelta
from app.database import get_db
from app.models.demand_data import DemandData

router = APIRouter()

@router.get("/historical")
def get_historical_demand(
    product_id: int,
    store_id: int,
    days: int = 90,
    db: Session = Depends(get_db)
):
    start_date = date.today() - timedelta(days=days)
    data = db.query(DemandData).filter(
        DemandData.product_id == product_id,
        DemandData.store_id == store_id,
        DemandData.date >= start_date
    ).order_by(DemandData.date).all()
    return data