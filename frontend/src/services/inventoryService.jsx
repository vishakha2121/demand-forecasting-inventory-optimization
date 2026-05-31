import api from './api';

export const inventoryService = {
  getOptimization: async (productId, storeId) => {
    return api.get(`/inventory/optimize/${productId}/${storeId}`);
  },
  
  updateInventory: async (productId, storeId, data) => {
    return api.put(`/inventory/${productId}/${storeId}`, data);
  },
  
  getAlerts: async () => {
    return api.get('/inventory/alerts');
  },
};