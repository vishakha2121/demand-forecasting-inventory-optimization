export const API_ENDPOINTS = {
  PRODUCTS: '/api/products',
  FORECAST: '/api/forecast/generate',
  INVENTORY: '/api/inventory',
  SIMULATION: '/api/simulation/run',
  DASHBOARD: '/api/dashboard/kpi',
  INSIGHTS: '/api/insights/recommendations',
};

export const FORECAST_MODELS = [
  { value: 'auto', label: 'Auto (Best)' },
  { value: 'arima', label: 'ARIMA' },
  { value: 'prophet', label: 'Prophet' },
  { value: 'ensemble', label: 'Ensemble' },
];