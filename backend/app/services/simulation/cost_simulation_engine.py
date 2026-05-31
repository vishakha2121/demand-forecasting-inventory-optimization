import numpy as np
from sqlalchemy.orm import Session
from app.models.product import Product

class CostSimulationEngine:
    def run_scenario(self, product_id: int, store_id: int, parameters: dict, db: Session):
        product = db.query(Product).filter(Product.id == product_id).first()
        
        # Simulation parameters
        demand_mean = parameters.get('demand_mean', 100)
        demand_std = parameters.get('demand_std', 20)
        order_quantity = parameters.get('order_quantity', 500)
        lead_time = product.lead_time_days if product else 7
        
        # Run simulation
        np.random.seed(42)
        demands = np.random.normal(demand_mean, demand_std, 30)
        
        inventory_levels = []
        stockouts = 0
        current_stock = order_quantity
        
        for demand in demands:
            demand = max(0, int(demand))
            if current_stock >= demand:
                current_stock -= demand
            else:
                stockouts += demand - current_stock
                current_stock = 0
            
            inventory_levels.append(current_stock)
            if current_stock < order_quantity * 0.2:
                current_stock += order_quantity
        
        holding_cost = sum(inventory_levels) * product.holding_cost_percent if product else 1000
        shortage_cost = stockouts * 10
        
        return {
            "simulation_id": 1,
            "results": {
                "inventory_levels": inventory_levels,
                "stockouts": stockouts,
                "avg_inventory": np.mean(inventory_levels),
                "max_inventory": max(inventory_levels)
            },
            "total_cost": holding_cost + shortage_cost,
            "recommendations": [
                "Increase safety stock by 15%",
                "Reduce order quantity to reduce holding cost",
                "Implement demand forecasting"
            ]
        }