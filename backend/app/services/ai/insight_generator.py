class InsightGenerator:
    def generate_insights(self, forecast_data, inventory_data):
        insights = []
        
        if forecast_data.get('predicted_demand', [0])[-1] > inventory_data.get('current_stock', 0):
            insights.append("⚠️ Predicted demand exceeds current stock - reorder soon")
        
        if inventory_data.get('current_stock', 0) < inventory_data.get('reorder_point', 0):
            insights.append("🔴 Stock below reorder point - immediate action needed")
        
        return insights