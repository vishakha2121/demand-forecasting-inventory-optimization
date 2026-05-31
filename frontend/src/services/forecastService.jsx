import api from './api';

export const forecastService = {
  generateForecast: async (productId, storeId, periods = 30, modelType = 'auto') => {
    return api.post('/forecast/generate', {
      product_id: productId,
      store_id: storeId,
      periods,
      model_type: modelType,
    });
  },
  
  getHistoricalDemand: async (productId, storeId, days = 90) => {
    return api.get('/demand/historical', {
      params: { product_id: productId, store_id: storeId, days },
    });
  },
};