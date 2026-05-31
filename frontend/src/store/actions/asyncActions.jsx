import { setForecastData, setLoading, setError } from '../slices/forecastSlice';
import { forecastService } from '../../services/forecastService';

export const fetchForecast = (productId, storeId, periods) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const data = await forecastService.generateForecast(productId, storeId, periods);
    dispatch(setForecastData(data));
  } catch (error) {
    dispatch(setError(error.message));
  }
};