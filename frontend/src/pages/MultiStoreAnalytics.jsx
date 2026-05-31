import React from 'react';
import Layout from '../components/layout/Layout';
import ChartWrapper from '../components/dashboard/ChartWrapper';

const MultiStoreAnalytics = () => {
  const storeData = [
    { store: 'Store A', sales: 12500, inventory: 4500, turnover: 2.8 },
    { store: 'Store B', sales: 9800, inventory: 3200, turnover: 3.1 },
    { store: 'Store C', sales: 15200, inventory: 5100, turnover: 3.0 },
    { store: 'Store D', sales: 8700, inventory: 2800, turnover: 3.2 },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Multi-Store Analytics</h1>
          <p className="text-gray-500 mt-1">Compare performance across all locations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartWrapper data={storeData} type="bar" title="Store Performance" xKey="store" yKey="sales" />
          <ChartWrapper data={storeData} type="bar" title="Inventory Levels" xKey="store" yKey="inventory" />
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left text-sm font-medium text-gray-600">Store</th>
                <th className="p-4 text-left text-sm font-medium text-gray-600">Sales (₹)</th>
                <th className="p-4 text-left text-sm font-medium text-gray-600">Inventory (₹)</th>
                <th className="p-4 text-left text-sm font-medium text-gray-600">Turnover Ratio</th>
              </tr>
            </thead>
            <tbody>
              {storeData.map((store, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  <td className="p-4 font-medium text-gray-900">{store.store}</td>
                  <td className="p-4 text-gray-600">₹{store.sales.toLocaleString()}</td>
                  <td className="p-4 text-gray-600">₹{store.inventory.toLocaleString()}</td>
                  <td className="p-4 text-gray-600">{store.turnover}x</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default MultiStoreAnalytics;