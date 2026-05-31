import numpy as np

class MonteCarloSimulator:
    def run_simulation(self, n_simulations=1000, demand_mean=100, demand_std=20, order_point=150):
        results = []
        
        for _ in range(n_simulations):
            demands = np.random.normal(demand_mean, demand_std, 52)  # 52 weeks
            stockouts = sum(1 for d in demands if d > order_point)
            results.append(stockouts)
        
        return {
            "mean_stockouts": np.mean(results),
            "std_stockouts": np.std(results),
            "95_percentile": np.percentile(results, 95)
        }