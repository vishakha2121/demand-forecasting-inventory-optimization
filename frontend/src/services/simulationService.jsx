import api from './api';

export const simulationService = {
  runSimulation: async (productId, storeId, parameters) => {
    return api.post('/simulation/run', {
      product_id: productId,
      store_id: storeId,
      parameters,
      simulation_type: 'cost',
    });
  },
  
  getScenarios: async () => {
    return api.get('/simulation/scenarios');
  },
};