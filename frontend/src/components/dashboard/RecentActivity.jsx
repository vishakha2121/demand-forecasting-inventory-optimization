import React from 'react';
import { formatDistanceToNow } from 'date-fns';

const RecentActivity = ({ activities }) => {
  const defaultActivities = [
    { id: 1, action: 'Forecast generated for Laptop', timestamp: new Date(), type: 'forecast' },
    { id: 2, action: 'Inventory optimized for Store A', timestamp: new Date(Date.now() - 3600000), type: 'inventory' },
    { id: 3, action: 'AI insights generated', timestamp: new Date(Date.now() - 7200000), type: 'ai' },
  ];

  const items = activities || defaultActivities;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {items.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
            <div className="w-2 h-2 bg-primary-500 rounded-full" />
            <div className="flex-1">
              <p className="text-sm text-gray-700">{activity.action}</p>
              <p className="text-xs text-gray-400">{formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;