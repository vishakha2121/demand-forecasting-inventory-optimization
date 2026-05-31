import React, { useState } from 'react';
import Button from '../common/Button';

const ReorderPointCalculator = ({ onCalculate }) => {
  const [dailyDemand, setDailyDemand] = useState(10);
  const [leadTime, setLeadTime] = useState(7);
  const [safetyStock, setSafetyStock] = useState(15);

  const reorderPoint = dailyDemand * leadTime + safetyStock;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Reorder Point Calculator</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Daily Demand</label>
          <input
            type="number"
            value={dailyDemand}
            onChange={(e) => setDailyDemand(parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lead Time (Days)</label>
          <input
            type="number"
            value={leadTime}
            onChange={(e) => setLeadTime(parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Safety Stock</label>
          <input
            type="number"
            value={safetyStock}
            onChange={(e) => setSafetyStock(parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div className="p-4 bg-primary-50 rounded-lg">
          <p className="text-sm text-gray-600">Recommended Reorder Point:</p>
          <p className="text-2xl font-bold text-primary-600">{reorderPoint} units</p>
        </div>
        <Button onClick={() => onCalculate?.({ dailyDemand, leadTime, safetyStock, reorderPoint })} className="w-full">
          Apply Recommendations
        </Button>
      </div>
    </div>
  );
};

export default ReorderPointCalculator;