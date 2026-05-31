import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area } from 'recharts';

const DemandChart = ({ historicalData, forecastData }) => {
  const combinedData = [
    ...(historicalData || []).map(d => ({ ...d, type: 'Historical' })),
    ...(forecastData || []).map(d => ({ ...d, type: 'Forecast' })),
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Demand Forecast</h3>
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={combinedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="quantity_sold" stroke="#3b82f6" name="Historical" strokeWidth={2} />
            <Line type="monotone" dataKey="predicted_demand" stroke="#8b5cf6" name="Forecast" strokeWidth={2} strokeDasharray="5 5" />
            <Area type="monotone" dataKey="upper_bound" stroke="none" fill="#8b5cf6" fillOpacity={0.1} />
            <Area type="monotone" dataKey="lower_bound" stroke="none" fill="#8b5cf6" fillOpacity={0.1} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DemandChart;