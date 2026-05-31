import api from './api';

export const geminiService = {
  getRecommendations: async (productId, storeId) => {
    return api.get('/insights/recommendations', {
      params: { product_id: productId, store_id: storeId },
    });
  },
  
  chatWithAI: async (message, context) => {
    return api.post('/insights/chat', { message, context });
  },
};