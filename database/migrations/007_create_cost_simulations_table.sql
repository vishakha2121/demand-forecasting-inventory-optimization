-- Create cost simulations table
CREATE TABLE IF NOT EXISTS cost_simulations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255),
    scenario_data JSON,
    total_cost FLOAT,
    holding_cost FLOAT,
    ordering_cost FLOAT,
    shortage_cost FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_cost_simulations_created ON cost_simulations(created_at);