import React from 'react';
import { FiCheck } from 'react-icons/fi';

const ModelSelector = ({ selected, onSelect, models }) => {
  const defaultModels = [
    { id: 'auto', name: 'Auto (Best)', accuracy: 92, speed: 'Fast' },
    { id: 'arima', name: 'ARIMA', accuracy: 88, speed: 'Medium' },
    { id: 'prophet', name: 'Prophet', accuracy: 90, speed: 'Slow' },
    { id: 'ensemble', name: 'Ensemble', accuracy: 94, speed: 'Very Slow' },
  ];

  const modelList = models || defaultModels;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Select Model</h3>
      <div className="space-y-2">
        {modelList.map((model) => (
          <button
            key={model.id}
            onClick={() => onSelect(model.id)}
            className={`w-full p-3 rounded-lg border transition-all text-left ${selected === model.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}`}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900">{model.name}</p>
                <p className="text-xs text-gray-500">Accuracy: {model.accuracy}% | Speed: {model.speed}</p>
              </div>
              {selected === model.id && <FiCheck className="text-primary-500 w-5 h-5" />}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModelSelector;