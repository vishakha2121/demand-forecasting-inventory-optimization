import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import InventoryTable from '../components/inventory/InventoryTable';
import ReorderPointCalculator from '../components/inventory/ReorderPointCalculator';
import StockLevelGauge from '../components/inventory/StockLevelGauge';
import MultiStoreView from '../components/inventory/MultiStoreView';

const InventoryOptimization = () => {
  const [inventoryItems] = useState([
    { id: 1, product_name: 'Laptop', sku: 'LAP001', current_stock: 45, reorder_point: 20, status: 'Healthy' },
    { id: 2, product_name: 'Smartphone', sku: 'PHN001', current_stock: 12, reorder_point: 25, status: 'Low' },
    { id: 3, product_name: 'Headphones', sku: 'HD001', current_stock: 78, reorder_point: 30, status: 'Healthy' },
  ]);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory Optimization</h1>
          <p className="text-gray-500 mt-1">Smart inventory management across all stores</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <InventoryTable items={inventoryItems} />
          </div>
          <div>
            <StockLevelGauge current={45} max={100} min={0} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ReorderPointCalculator />
          <MultiStoreView />
        </div>
      </div>
    </Layout>
  );
};

export default InventoryOptimization;