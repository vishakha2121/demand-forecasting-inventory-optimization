-- Total sales by product
SELECT p.name, SUM(d.quantity_sold) as total_sold, SUM(d.revenue) as total_revenue
FROM demand_data d
JOIN products p ON d.product_id = p.id
GROUP BY d.product_id
ORDER BY total_revenue DESC;

-- Monthly demand trend
SELECT strftime('%Y-%m', date) as month, SUM(quantity_sold) as total_demand
FROM demand_data
GROUP BY month
ORDER BY month DESC;

-- Top performing stores
SELECT s.name, SUM(d.revenue) as total_revenue, SUM(d.quantity_sold) as total_units
FROM demand_data d
JOIN stores s ON d.store_id = s.id
GROUP BY d.store_id
ORDER BY total_revenue DESC
LIMIT 5;

-- Inventory turnover by product
SELECT p.name, 
       SUM(d.quantity_sold) as total_sold,
       AVG(i.current_stock) as avg_stock,
       CAST(SUM(d.quantity_sold) AS FLOAT) / AVG(i.current_stock) as turnover_ratio
FROM inventory i
JOIN products p ON i.product_id = p.id
JOIN demand_data d ON d.product_id = p.id
GROUP BY p.id
ORDER BY turnover_ratio DESC;