import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import forecastReducer from './slices/forecastSlice';
import inventoryReducer from './slices/inventorySlice';
import simulationReducer from './slices/simulationSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    forecast: forecastReducer,
    inventory: inventoryReducer,
    simulation: simulationReducer,
    ui: uiReducer,
  },
});