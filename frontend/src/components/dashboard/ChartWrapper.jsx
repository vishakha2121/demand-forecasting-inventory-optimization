import React from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ChartWrapper = ({ data, type = 'line', title, xKey = 'date', yKey = 'value' }) => {
  const charts = {
    line: (
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey={yKey} stroke="#3b82f6" strokeWidth={2} dot={false} />
      </LineChart>
    ),
    area: (
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey={yKey} fill="#3b82f6" fillOpacity={0.3} stroke="#3b82f6" />
      </AreaChart>
    ),
    bar: (
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Bar dataKey={yKey} fill="#8b5cf6" />
      </BarChart>
    ),
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {title && <h3 className="font-semibold text-gray-900 mb-4">{title}</h3>}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {charts[type]}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartWrapper;