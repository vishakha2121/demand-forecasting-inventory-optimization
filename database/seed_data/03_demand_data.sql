-- Insert sample demand data (last 90 days)
INSERT OR IGNORE INTO demand_data (product_id, store_id, date, quantity_sold, revenue) VALUES
-- Product 1 (Laptop) at Store 1
(1, 1, date('now', '-90 days'), 5, 449995),
(1, 1, date('now', '-89 days'), 3, 269997),
(1, 1, date('now', '-88 days'), 7, 629993),
(1, 1, date('now', '-87 days'), 4, 359996),
(1, 1, date('now', '-86 days'), 6, 539994),
(1, 1, date('now', '-85 days'), 5, 449995),
(1, 1, date('now', '-84 days'), 8, 719992),
(1, 1, date('now', '-83 days'), 4, 359996),
(1, 1, date('now', '-82 days'), 6, 539994),
(1, 1, date('now', '-81 days'), 7, 629993),

-- Product 2 (Smartphone) at Store 1
(2, 1, date('now', '-90 days'), 12, 839988),
(2, 1, date('now', '-89 days'), 15, 1049985),
(2, 1, date('now', '-88 days'), 10, 699990),
(2, 1, date('now', '-87 days'), 18, 1259982),
(2, 1, date('now', '-86 days'), 14, 979986),
(2, 1, date('now', '-85 days'), 11, 769989),
(2, 1, date('now', '-84 days'), 16, 1119984),
(2, 1, date('now', '-83 days'), 13, 909987),
(2, 1, date('now', '-82 days'), 17, 1189983),
(2, 1, date('now', '-81 days'), 12, 839988),

-- Product 1 at Store 2
(1, 2, date('now', '-90 days'), 3, 269997),
(1, 2, date('now', '-89 days'), 4, 359996),
(1, 2, date('now', '-88 days'), 2, 179998),
(1, 2, date('now', '-87 days'), 5, 449995),
(1, 2, date('now', '-86 days'), 3, 269997),
(1, 2, date('now', '-85 days'), 4, 359996),
(1, 2, date('now', '-84 days'), 6, 539994),
(1, 2, date('now', '-83 days'), 3, 269997),
(1, 2, date('now', '-82 days'), 5, 449995),
(1, 2, date('now', '-81 days'), 4, 359996),

-- Headphones (Product 3) at multiple stores
(3, 1, date('now', '-90 days'), 25, 249975),
(3, 1, date('now', '-89 days'), 30, 299970),
(3, 2, date('now', '-90 days'), 18, 179982),
(3, 2, date('now', '-89 days'), 22, 219978),
(3, 3, date('now', '-90 days'), 35, 349965),
(3, 3, date('now', '-89 days'), 40, 399960);