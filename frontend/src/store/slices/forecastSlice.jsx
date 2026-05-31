import { createSlice } from '@reduxjs/toolkit';

const forecastSlice = createSlice({
  name: 'forecast',
  initialState: {
    data: null,
    loading: false,
    error: null,
    historicalData: [],
  },
  reducers: {
    setForecastData: (state, action) => {
      state.data = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    setHistoricalData: (state, action) => {
      state.historicalData = action.payload;
    },
  },
});

export const { setForecastData, setLoading, setError, setHistoricalData } = forecastSlice.actions;
export default forecastSlice.reducer;