-- Get historical demand for forecasting
SELECT date, quantity_sold, revenue
FROM demand_data
WHERE product_id = ? AND store_id = ?
ORDER BY date
LIMIT ?;

-- Get latest forecast for product
SELECT * FROM forecast_results
WHERE product_id = ? AND store_id = ?
ORDER BY forecast_date DESC
LIMIT 1;

-- Forecast accuracy over time
SELECT model_used, AVG(accuracy_score) as avg_accuracy
FROM forecast_results
GROUP BY model_used
ORDER BY avg_accuracy DESC;

-- Seasonal patterns
SELECT strftime('%m', date) as month, AVG(quantity_sold) as avg_demand
FROM demand_data
WHERE product_id = ?
GROUP BY month
ORDER BY month;