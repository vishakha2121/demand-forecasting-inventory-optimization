import React from 'react';
import { FiDollarSign, FiPackage, FiAlertTriangle } from 'react-icons/fi';
import { formatCurrency } from '../../utils/formatters';

const SimulationResults = ({ results }) => {
  if (!results) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Simulation Results</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-green-50 rounded-lg">
          <FiDollarSign className="w-6 h-6 text-green-600 mb-2" />
          <p className="text-sm text-gray-600">Total Cost</p>
          <p className="text-xl font-bold text-green-600">{formatCurrency(results.total_cost || 0)}</p>
        </div>
        <div className="p-4 bg-blue-50 rounded-lg">
          <FiPackage className="w-6 h-6 text-blue-600 mb-2" />
          <p className="text-sm text-gray-600">Avg Inventory</p>
          <p className="text-xl font-bold text-blue-600">{Math.round(results.avg_inventory || 0)} units</p>
        </div>
        <div className="p-4 bg-red-50 rounded-lg">
          <FiAlertTriangle className="w-6 h-6 text-red-600 mb-2" />
          <p className="text-sm text-gray-600">Stockouts</p>
          <p className="text-xl font-bold text-red-600">{results.stockouts || 0} events</p>
        </div>
      </div>
      <div className="space-y-2">
        <h4 className="font-medium text-gray-900">Recommendations</h4>
        <ul className="list-disc list-inside space-y-1">
          {results.recommendations?.map((rec, idx) => (
            <li key={idx} className="text-sm text-gray-600">{rec}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SimulationResults;