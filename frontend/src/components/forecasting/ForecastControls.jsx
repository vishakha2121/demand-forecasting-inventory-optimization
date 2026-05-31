import React, { useState } from 'react';
import Button from '../common/Button';
import Select from '../common/Select';
import { FORECAST_MODELS } from '../../utils/constants';

const ForecastControls = ({ onGenerate, loading }) => {
  const [periods, setPeriods] = useState(30);
  const [model, setModel] = useState('auto');

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Forecast Controls</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Forecast Period (Days)</label>
          <input
            type="range"
            min="7"
            max="90"
            step="7"
            value={periods}
            onChange={(e) => setPeriods(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-1">
            <span>7 days</span>
            <span>{periods} days</span>
            <span>90 days</span>
          </div>
        </div>
        
        <Select
          label="Model Type"
          options={FORECAST_MODELS}
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />
        
        <Button onClick={() => onGenerate(periods, model)} loading={loading} className="w-full">
          Generate Forecast
        </Button>
      </div>
    </div>
  );
};

export default ForecastControls;