-- Create demand data table
CREATE TABLE IF NOT EXISTS demand_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    store_id INTEGER NOT NULL,
    date DATE NOT NULL,
    quantity_sold INTEGER DEFAULT 0,
    revenue FLOAT DEFAULT 0.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

CREATE INDEX idx_demand_product ON demand_data(product_id);
CREATE INDEX idx_demand_store ON demand_data(store_id);
CREATE INDEX idx_demand_date ON demand_data(date);
CREATE UNIQUE INDEX idx_demand_unique ON demand_data(product_id, store_id, date);