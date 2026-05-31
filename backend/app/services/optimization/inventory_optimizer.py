from sqlalchemy.orm import Session
from app.models.inventory import Inventory
from app.models.product import Product
from .safety_stock_calculator import SafetyStockCalculator
from .reorder_point_optimizer import ReorderPointOptimizer

class InventoryOptimizer:
    def __init__(self):
        self.safety_calc = SafetyStockCalculator()
        self.reorder_calc = ReorderPointOptimizer()
    
    def calculate_optimal_inventory(self, product_id: int, store_id: int, db: Session):
        product = db.query(Product).filter(Product.id == product_id).first()
        if not product:
            return {"error": "Product not found"}
        
        # Simple EOQ formula
        annual_demand = 1000  # Placeholder
        order_cost = 50
        holding_cost = product.unit_price * product.holding_cost_percent
        
        eoq = (2 * annual_demand * order_cost / holding_cost) ** 0.5
        
        safety_stock = self.safety_calc.calculate(annual_demand, product.lead_time_days)
        reorder_point = self.reorder_calc.calculate(annual_demand/365, product.lead_time_days, safety_stock)
        
        return {
            "product_id": product_id,
            "store_id": store_id,
            "optimal_order_quantity": round(eoq),
            "safety_stock": round(safety_stock),
            "reorder_point": round(reorder_point),
            "total_inventory_cost": round(eoq * holding_cost + (annual_demand/eoq) * order_cost, 2)
        }