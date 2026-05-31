import React from 'react';
import { FiCheck, FiChevronRight } from 'react-icons/fi';

const RecommendationList = ({ recommendations }) => {
  const defaults = [
    { id: 1, text: 'Increase safety stock for Product A by 20%', priority: 'High', impact: '+15% service level' },
    { id: 2, text: 'Reduce order quantity for Product B', priority: 'Medium', impact: '-8% holding cost' },
    { id: 3, text: 'Add seasonal forecast for Q4', priority: 'High', impact: 'Prevent stockouts' },
  ];

  const items = recommendations || defaults;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">AI Recommendations</h3>
      <div className="space-y-3">
        {items.map((rec) => (
          <div key={rec.id} className="p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <FiCheck className="w-4 h-4 text-green-500" />
                  <p className="text-sm font-medium text-gray-900">{rec.text}</p>
                </div>
                <p className="text-xs text-gray-500 ml-6">Impact: {rec.impact}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${rec.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {rec.priority}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendationList;