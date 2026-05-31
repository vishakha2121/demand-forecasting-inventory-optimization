#!/usr/bin/env python3
import numpy as np
import json

def run_monte_carlo_simulation(n_simulations=1000):
    """Run Monte Carlo simulation"""
    
    results = []
    
    for _ in range(n_simulations):
        demand = np.random.normal(100, 20)
        lead_time = np.random.normal(7, 1)
        cost = demand * lead_time * np.random.uniform(0.8, 1.2)
        results.append(cost)
    
    stats = {
        "mean_cost": np.mean(results),
        "std_cost": np.std(results),
        "min_cost": np.min(results),
        "max_cost": np.max(results),
        "percentile_95": np.percentile(results, 95)
    }
    
    with open('simulation_results.json', 'w') as f:
        json.dump(stats, f, indent=2)
    
    print(f"Simulation complete: {n_simulations} iterations")
    print(f"Mean cost: ${stats['mean_cost']:.2f}")
    
    return stats

if __name__ == "__main__":
    run_monte_carlo_simulation()