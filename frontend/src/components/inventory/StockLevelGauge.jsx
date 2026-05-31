import React from 'react';

const StockLevelGauge = ({ current, max, min = 0 }) => {
  const percentage = ((current - min) / (max - min)) * 100;
  const isLow = percentage < 20;
  const isHigh = percentage > 80;

  const getColor = () => {
    if (isLow) return 'bg-red-500';
    if (isHigh) return 'bg-green-500';
    return 'bg-yellow-500';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Stock Level</h3>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Current Stock</span>
          <span className="font-semibold text-gray-900">{current} units</span>
        </div>
        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
          <div className={`h-full transition-all duration-500 ${getColor()}`} style={{ width: `${percentage}%` }} />
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Min: {min}</span>
          <span>Max: {max}</span>
        </div>
        {isLow && <p className="text-red-600 text-sm">⚠️ Low stock alert!</p>}
      </div>
    </div>
  );
};

export default StockLevelGauge;