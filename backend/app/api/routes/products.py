from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.product import Product

router = APIRouter()

@router.get("/")
def get_products(db: Session = Depends(get_db)):
    """Get all products"""
    products = db.query(Product).all()
    return products

@router.get("/{product_id}")
def get_product(product_id: int, db: Session = Depends(get_db)):
    """Get product by ID"""
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(404, "Product not found")
    return product

@router.post("/")
def create_product(name: str, sku: str, unit_price: float, db: Session = Depends(get_db)):
    """Create new product"""
    product = Product(name=name, sku=sku, unit_price=unit_price)
    db.add(product)
    db.commit()
    db.refresh(product)
    return product