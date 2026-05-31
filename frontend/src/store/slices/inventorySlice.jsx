import { createSlice } from '@reduxjs/toolkit';

const inventorySlice = createSlice({
  name: 'inventory',
  initialState: {
    items: [],
    optimization: null,
    alerts: [],
  },
  reducers: {
    setInventory: (state, action) => {
      state.items = action.payload;
    },
    setOptimization: (state, action) => {
      state.optimization = action.payload;
    },
    setAlerts: (state, action) => {
      state.alerts = action.payload;
    },
  },
});

export const { setInventory, setOptimization, setAlerts } = inventorySlice.actions;
export default inventorySlice.reducer;