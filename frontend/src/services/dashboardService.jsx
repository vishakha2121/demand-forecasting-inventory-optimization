import api from './api';

export const dashboardService = {
  getKPIs: async () => {
    return api.get('/dashboard/kpi');
  },
  
  getTrends: async (period = 'weekly') => {
    return api.get('/dashboard/trends', { params: { period } });
  },
};