import React from 'react';
import { FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const StockAlert = ({ alerts }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Stock Alerts</h3>
      <div className="space-y-3">
        {alerts?.map((alert, idx) => (
          <div key={idx} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
            <FiAlertCircle className="text-red-500 w-5 h-5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-700">{alert.product_name}</p>
              <p className="text-xs text-red-600">Current stock: {alert.current_stock} | Reorder point: {alert.reorder_point}</p>
            </div>
          </div>
        ))}
        {(!alerts || alerts.length === 0) && (
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
            <FiCheckCircle className="text-green-500 w-5 h-5" />
            <p className="text-sm text-green-700">All inventory levels are healthy</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockAlert;