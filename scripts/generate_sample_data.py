#!/usr/bin/env python3
import random
import csv
from datetime import datetime, timedelta
import os

def generate_sample_data():
    """Generate sample data for testing"""
    
    products = [
        (1, "Laptop", "Electronics", "LAP001", 89999, 5, 0.25),
        (2, "Smartphone", "Electronics", "PHN001", 69999, 4, 0.25),
        (3, "Headphones", "Audio", "AUD001", 9999, 3, 0.20),
        (4, "Keyboard", "Accessories", "ACC001", 4999, 3, 0.20),
    ]
    
    stores = [
        (1, "Store A", "Delhi", "Delhi", "Flagship", 5000),
        (2, "Store B", "Mumbai", "Mumbai", "Standard", 3000),
        (3, "Store C", "Bangalore", "Bangalore", "Standard", 2800),
    ]
    
    # Generate demand data
    demand_data = []
    start_date = datetime.now() - timedelta(days=90)
    
    for day in range(90):
        date = start_date + timedelta(days=day)
        for product in products:
            for store in stores:
                demand = random.randint(1, 50)
                revenue = demand * product[4]
                demand_data.append([product[0], store[0], date.strftime('%Y-%m-%d'), demand, revenue])
    
    # Save to CSV
    os.makedirs('../backend/data/sample_data', exist_ok=True)
    
    with open('../backend/data/sample_data/historical_demand.csv', 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['product_id', 'store_id', 'date', 'quantity_sold', 'revenue'])
        writer.writerows(demand_data)
    
    print(f"Generated {len(demand_data)} demand records")

if __name__ == "__main__":
    generate_sample_data()