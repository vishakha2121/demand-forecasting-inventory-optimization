import google.generativeai as genai
from app.config import config

class GeminiInsightService:
    def __init__(self):
        if config.GEMINI_API_KEY:
            genai.configure(api_key=config.GEMINI_API_KEY)
            self.model = genai.GenerativeModel('gemini-pro')
        else:
            self.model = None
    
    def generate_recommendations(self, product_id, store_id, db):
        if self.model:
            prompt = f"Generate 3 inventory optimization recommendations for product {product_id} at store {store_id}"
            response = self.model.generate_content(prompt)
            return {"recommendations": [response.text], "source": "gemini"}
        else:
            # Fallback recommendations
            return {
                "recommendations": [
                    "Increase safety stock by 20% for seasonal demand",
                    "Implement automated reordering system",
                    "Review lead times with suppliers"
                ],
                "source": "fallback"
            }