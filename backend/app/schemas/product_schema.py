from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class ProductCreate(BaseModel):
    name: str
    category: str
    sku: str
    unit_price: float = 0.0
    lead_time_days: int = 7
    holding_cost_percent: float = 0.25

class ProductResponse(BaseModel):
    id: int
    name: str
    category: str
    sku: str
    unit_price: float
    lead_time_days: int
    created_at: datetime
    
    class Config:
        from_attributes = True