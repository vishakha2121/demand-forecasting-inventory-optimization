import React, { useState } from 'react';
import Button from '../common/Button';
import ParameterSliders from './ParameterSliders';
import SimulationResults from './SimulationResults';

const CostSimulator = ({ onRun }) => {
  const [parameters, setParameters] = useState({
    demandMean: 100,
    demandStd: 20,
    orderQuantity: 500,
    holdingCost: 25,
    shortageCost: 10,
  });
  const [results, setResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    try {
      const res = await onRun?.(parameters);
      setResults(res);
    } catch (error) {
      console.error('Simulation failed:', error);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-6">
      <ParameterSliders parameters={parameters} onChange={setParameters} />
      <Button onClick={handleRun} loading={isRunning} className="w-full">
        Run Cost Simulation
      </Button>
      {results && <SimulationResults results={results} />}
    </div>
  );
};

export default CostSimulator;