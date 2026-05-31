class ReorderPointOptimizer:
    def calculate(self, daily_demand, lead_time_days, safety_stock):
        return daily_demand * lead_time_days + safety_stock