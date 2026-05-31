import React from 'react';
import { FiTrendingUp, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const InsightCard = ({ insight }) => {
  const icons = {
    warning: <FiAlertCircle className="w-5 h-5 text-yellow-500" />,
    success: <FiCheckCircle className="w-5 h-5 text-green-500" />,
    info: <FiTrendingUp className="w-5 h-5 text-blue-500" />,
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-primary-500">
      <div className="flex items-start gap-3">
        {icons[insight?.type || 'info']}
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900">{insight?.title}</p>
          <p className="text-sm text-gray-600 mt-1">{insight?.description}</p>
          {insight?.action && (
            <button className="text-sm text-primary-600 hover:text-primary-700 mt-2">
              {insight.action}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InsightCard;