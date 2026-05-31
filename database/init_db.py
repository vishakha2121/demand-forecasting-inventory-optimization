#!/usr/bin/env python3
import sqlite3
import os
from pathlib import Path

def init_database():
    """Initialize database with all tables and seed data"""
    
    # Database path
    db_path = Path(__file__).parent.parent / "backend" / "data" / "database" / "demand_forecast.db"
    db_path.parent.mkdir(parents=True, exist_ok=True)
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Run migrations
    migrations_dir = Path(__file__).parent / "migrations"
    migration_files = sorted(migrations_dir.glob("*.sql"))
    
    print(f"Running {len(migration_files)} migrations...")
    for migration in migration_files:
        print(f"  Applying: {migration.name}")
        with open(migration, 'r') as f:
            sql = f.read()
            cursor.executescript(sql)
    
    # Run seed data
    seed_dir = Path(__file__).parent / "seed_data"
    seed_files = sorted(seed_dir.glob("*.sql"))
    
    print(f"\nLoading {len(seed_files)} seed files...")
    for seed in seed_files:
        print(f"  Seeding: {seed.name}")
        with open(seed, 'r') as f:
            sql = f.read()
            cursor.executescript(sql)
    
    conn.commit()
    conn.close()
    
    print(f"\n✅ Database initialized successfully at: {db_path}")
    
    # Verify tables
    verify_tables(db_path)

def verify_tables(db_path):
    """Verify all tables were created"""
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()
    
    print("\n📊 Created tables:")
    for table in tables:
        print(f"  - {table[0]}")
    
    # Count records
    print("\n📈 Record counts:")
    for table in ['products', 'stores', 'demand_data', 'inventory']:
        cursor.execute(f"SELECT COUNT(*) FROM {table}")
        count = cursor.fetchone()[0]
        print(f"  {table}: {count} records")
    
    conn.close()

if __name__ == "__main__":
    init_database()