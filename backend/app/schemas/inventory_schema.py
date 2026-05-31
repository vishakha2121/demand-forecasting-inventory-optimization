from pydantic import BaseModel
from typing import Optional

class InventoryUpdate(BaseModel):
    current_stock: Optional[int] = None
    safety_stock: Optional[int] = None
    reorder_point: Optional[int] = None

class InventoryResponse(BaseModel):
    product_id: int
    store_id: int
    current_stock: int
    safety_stock: int
    reorder_point: int
    optimal_order_quantity: int
    days_of_inventory: float