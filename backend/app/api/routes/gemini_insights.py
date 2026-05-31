from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.ai.gemini_service import GeminiInsightService

router = APIRouter()
insight_service = GeminiInsightService()

@router.get("/recommendations")
def get_ai_recommendations(product_id: int, store_id: int, db: Session = Depends(get_db)):
    try:
        recommendations = insight_service.generate_recommendations(product_id, store_id, db)
        return recommendations
    except Exception as e:
        raise HTTPException(500, f"AI service error: {str(e)}")