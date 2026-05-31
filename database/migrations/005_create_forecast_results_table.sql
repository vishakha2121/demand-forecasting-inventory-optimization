-- Create forecast results table
CREATE TABLE IF NOT EXISTS forecast_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    store_id INTEGER NOT NULL,
    forecast_date DATE NOT NULL,
    predicted_demand FLOAT DEFAULT 0.0,
    lower_bound FLOAT DEFAULT 0.0,
    upper_bound FLOAT DEFAULT 0.0,
    model_used VARCHAR(50),
    accuracy_score FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

CREATE INDEX idx_forecast_product ON forecast_results(product_id);
CREATE INDEX idx_forecast_store ON forecast_results(store_id);
CREATE INDEX idx_forecast_date ON forecast_results(forecast_date);