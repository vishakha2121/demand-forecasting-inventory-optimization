-- Create simulation logs table
CREATE TABLE IF NOT EXISTS simulation_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    simulation_type VARCHAR(50),
    parameters JSON,
    results JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_simulation_type ON simulation_logs(simulation_type);
CREATE INDEX idx_simulation_created ON simulation_logs(created_at);