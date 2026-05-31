import { createSlice } from '@reduxjs/toolkit';

const simulationSlice = createSlice({
  name: 'simulation',
  initialState: {
    results: null,
    isRunning: false,
    scenarios: [],
  },
  reducers: {
    setResults: (state, action) => {
      state.results = action.payload;
      state.isRunning = false;
    },
    setRunning: (state, action) => {
      state.isRunning = action.payload;
    },
    addScenario: (state, action) => {
      state.scenarios.push(action.payload);
    },
  },
});

export const { setResults, setRunning, addScenario } = simulationSlice.actions;
export default simulationSlice.reducer;