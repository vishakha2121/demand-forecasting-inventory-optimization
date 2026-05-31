#!/usr/bin/env python3
import shutil
import os
from datetime import datetime

def backup_database():
    """Backup SQLite database"""
    
    db_path = '../backend/data/database/demand_forecast.db'
    backup_dir = '../backups'
    
    os.makedirs(backup_dir, exist_ok=True)
    
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    backup_path = f'{backup_dir}/demand_forecast_backup_{timestamp}.db'
    
    if os.path.exists(db_path):
        shutil.copy2(db_path, backup_path)
        print(f"Backup created: {backup_path}")
    else:
        print("Database not found!")

if __name__ == "__main__":
    backup_database()