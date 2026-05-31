import React from 'react';

const ParameterSliders = ({ parameters, onChange }) => {
  const sliders = [
    { key: 'demandMean', label: 'Mean Demand', min: 50, max: 200, step: 5, unit: 'units' },
    { key: 'demandStd', label: 'Demand Variability', min: 5, max: 50, step: 5, unit: 'units' },
    { key: 'orderQuantity', label: 'Order Quantity', min: 100, max: 1000, step: 50, unit: 'units' },
    { key: 'holdingCost', label: 'Holding Cost', min: 5, max: 50, step: 5, unit: '%' },
    { key: 'shortageCost', label: 'Shortage Cost', min: 5, max: 30, step: 5, unit: '/unit' },
  ];

  const handleChange = (key, value) => {
    onChange({ ...parameters, [key]: parseInt(value) });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Simulation Parameters</h3>
      <div className="space-y-5">
        {sliders.map((slider) => (
          <div key={slider.key}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">{slider.label}</span>
              <span className="text-gray-900 font-medium">
                {parameters[slider.key]} {slider.unit}
              </span>
            </div>
            <input
              type="range"
              min={slider.min}
              max={slider.max}
              step={slider.step}
              value={parameters[slider.key]}
              onChange={(e) => handleChange(slider.key, e.target.value)}
              className="w-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParameterSliders;