-- Insert sample inventory data
INSERT OR IGNORE INTO inventory (product_id, store_id, current_stock, safety_stock, reorder_point, optimal_order_quantity, updated_at) VALUES
-- Store 1 inventory
(1, 1, 45, 10, 25, 50, CURRENT_TIMESTAMP),
(2, 1, 32, 12, 30, 60, CURRENT_TIMESTAMP),
(3, 1, 78, 15, 35, 80, CURRENT_TIMESTAMP),
(4, 1, 120, 20, 40, 100, CURRENT_TIMESTAMP),
(5, 1, 200, 25, 50, 150, CURRENT_TIMESTAMP),

-- Store 2 inventory
(1, 2, 28, 8, 20, 40, CURRENT_TIMESTAMP),
(2, 2, 25, 10, 25, 50, CURRENT_TIMESTAMP),
(3, 2, 55, 12, 28, 60, CURRENT_TIMESTAMP),
(4, 2, 85, 15, 30, 80, CURRENT_TIMESTAMP),

-- Store 3 inventory
(1, 3, 35, 10, 22, 45, CURRENT_TIMESTAMP),
(2, 3, 40, 12, 28, 55, CURRENT_TIMESTAMP),
(3, 3, 90, 15, 32, 70, CURRENT_TIMESTAMP),
(6, 3, 15, 5, 12, 25, CURRENT_TIMESTAMP),

-- Low stock alerts
(2, 4, 8, 10, 25, 50, CURRENT_TIMESTAMP),
(6, 1, 5, 8, 15, 30, CURRENT_TIMESTAMP);