import numpy as np

class SafetyStockCalculator:
    def calculate(self, annual_demand, lead_time_days, service_level=0.95):
        # Z-score for 95% service level
        z_score = 1.645
        daily_demand = annual_demand / 365
        demand_std = daily_demand * 0.3  # Assume 30% variability
        
        safety_stock = z_score * demand_std * np.sqrt(lead_time_days)
        return safety_stock