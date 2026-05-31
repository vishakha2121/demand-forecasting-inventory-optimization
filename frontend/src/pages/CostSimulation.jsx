import React from 'react';
import Layout from '../components/layout/Layout';
import CostSimulator from '../components/simulation/CostSimulator';
import ScenarioComparer from '../components/simulation/ScenarioComparer';
import toast from 'react-hot-toast';

const CostSimulation = () => {
  const handleSimulation = async (params) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Simulation completed!');
    return {
      total_cost: 12500,
      avg_inventory: 320,
      stockouts: 5,
      recommendations: ['Increase safety stock by 15%', 'Reduce order quantity to 400 units'],
    };
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cost Simulation</h1>
          <p className="text-gray-500 mt-1">Analyze inventory costs and optimize decisions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <CostSimulator onRun={handleSimulation} />
          </div>
          <div>
            <ScenarioComparer />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CostSimulation;