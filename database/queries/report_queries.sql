-- Daily sales report
SELECT date, 
       COUNT(DISTINCT product_id) as products_sold,
       SUM(quantity_sold) as total_units,
       SUM(revenue) as total_revenue
FROM demand_data
WHERE date >= date('now', '-30 days')
GROUP BY date
ORDER BY date DESC;

-- Low stock report
SELECT p.name, s.name as store_name, i.current_stock, i.reorder_point
FROM inventory i
JOIN products p ON i.product_id = p.id
JOIN stores s ON i.store_id = s.id
WHERE i.current_stock <= i.reorder_point
ORDER BY i.current_stock ASC;

-- Cost simulation summary
SELECT name, total_cost, holding_cost, ordering_cost, shortage_cost
FROM cost_simulations
ORDER BY total_cost ASC
LIMIT 10;

-- AI insights summary
SELECT insight_type, COUNT(*) as count, AVG(confidence_score) as avg_confidence
FROM ai_insights
WHERE created_at >= date('now', '-30 days')
GROUP BY insight_type
ORDER BY count DESC;