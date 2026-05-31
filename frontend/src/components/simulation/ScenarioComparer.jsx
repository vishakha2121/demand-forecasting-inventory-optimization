import React from 'react';
import { formatCurrency } from '../../utils/formatters';

const ScenarioComparer = ({ scenarios }) => {
  const defaultScenarios = [
    { name: 'Current', cost: 15000, serviceLevel: 92, stockouts: 8 },
    { name: 'Optimized', cost: 12500, serviceLevel: 95, stockouts: 3 },
    { name: 'Aggressive', cost: 18000, serviceLevel: 98, stockouts: 1 },
  ];

  const data = scenarios || defaultScenarios;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Scenario Comparison</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left p-3 text-sm font-medium text-gray-600">Scenario</th>
              <th className="text-left p-3 text-sm font-medium text-gray-600">Total Cost</th>
              <th className="text-left p-3 text-sm font-medium text-gray-600">Service Level</th>
              <th className="text-left p-3 text-sm font-medium text-gray-600">Stockouts</th>
            </tr>
          </thead>
          <tbody>
            {data.map((scenario, idx) => (
              <tr key={idx} className="border-b border-gray-100">
                <td className="p-3 font-medium text-gray-900">{scenario.name}</td>
                <td className="p-3 text-gray-600">{formatCurrency(scenario.cost)}</td>
                <td className="p-3 text-gray-600">{scenario.serviceLevel}%</td>
                <td className="p-3 text-gray-600">{scenario.stockouts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScenarioComparer;