from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.models.demand_data import DemandData
from app.models.inventory import Inventory
from app.models.product import Product

router = APIRouter()

@router.get("/kpi")
def get_kpi_metrics(db: Session = Depends(get_db)):
    """Get dashboard KPI metrics"""
    
    # Total sales
    total_sales = db.query(func.sum(DemandData.quantity_sold)).scalar() or 0
    
    # Total revenue
    total_revenue = db.query(func.sum(DemandData.revenue)).scalar() or 0
    
    # Total inventory value
    inventory_data = db.query(Inventory).all()
    total_inventory_value = 0
    for inv in inventory_data:
        product = db.query(Product).filter(Product.id == inv.product_id).first()
        if product:
            total_inventory_value += inv.current_stock * product.unit_price
    
    # Active products
    active_products = db.query(DemandData.product_id).distinct().count()
    
    # Low stock alerts count
    low_stock_alerts = db.query(Inventory).filter(
        Inventory.current_stock <= Inventory.reorder_point
    ).count()
    
    return {
        "total_sales": total_sales,
        "total_revenue": float(total_revenue),
        "inventory_value": float(total_inventory_value),
        "active_products": active_products,
        "low_stock_alerts": low_stock_alerts,
        "inventory_turnover": round(total_sales / max(total_inventory_value, 1), 2) if total_inventory_value > 0 else 0
    }