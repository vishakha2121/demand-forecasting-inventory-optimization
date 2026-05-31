from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models.store import Store

router = APIRouter()

@router.get("/")
def get_stores(db: Session = Depends(get_db)):
    return db.query(Store).all()

@router.post("/")
def create_store(name: str, location: str, db: Session = Depends(get_db)):
    store = Store(name=name, location=location)
    db.add(store)
    db.commit()
    db.refresh(store)
    return store