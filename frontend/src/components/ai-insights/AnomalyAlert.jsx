import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';

const AnomalyAlert = ({ anomalies }) => {
  const defaultAnomalies = [
    { date: '2024-01-15', demand: 245, expected: 120, deviation: '+104%' },
    { date: '2024-01-22', demand: 35, expected: 115, deviation: '-70%' },
  ];

  const data = anomalies || defaultAnomalies;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Anomaly Detection</h3>
      {data.length === 0 ? (
        <p className="text-gray-500 text-sm">No anomalies detected in recent demand</p>
      ) : (
        <div className="space-y-3">
          {data.map((anomaly, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
              <FiAlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-700">Unusual demand detected</p>
                <p className="text-xs text-red-600">Date: {anomaly.date} | Demand: {anomaly.demand} units</p>
                <p className="text-xs text-red-500">Deviation: {anomaly.deviation} from normal</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnomalyAlert;