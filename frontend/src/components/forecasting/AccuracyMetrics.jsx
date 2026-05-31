import React from 'react';
import { FiTrendingUp, FiTrendingDown, FiActivity } from 'react-icons/fi';

const AccuracyMetrics = ({ metrics }) => {
  const defaultMetrics = {
    mape: 12.5,
    rmse: 145.2,
    mae: 98.7,
    r2: 0.89,
  };

  const data = metrics || defaultMetrics;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Model Accuracy</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <FiActivity className="w-5 h-5 text-primary-500 mx-auto mb-1" />
          <p className="text-xs text-gray-500">MAPE</p>
          <p className="text-lg font-bold text-gray-900">{data.mape}%</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <FiTrendingUp className="w-5 h-5 text-green-500 mx-auto mb-1" />
          <p className="text-xs text-gray-500">R² Score</p>
          <p className="text-lg font-bold text-gray-900">{data.r2}</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500">RMSE</p>
          <p className="text-lg font-bold text-gray-900">{data.rmse}</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500">MAE</p>
          <p className="text-lg font-bold text-gray-900">{data.mae}</p>
        </div>
      </div>
    </div>
  );
};

export default AccuracyMetrics;