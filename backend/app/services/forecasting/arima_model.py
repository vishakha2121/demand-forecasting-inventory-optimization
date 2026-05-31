class ARIMAModel:
    def predict(self, historical_data, periods=30):
        # Simplified ARIMA for practice (CPU-friendly)
        if len(historical_data) < 10:
            return [100] * periods
        import numpy as np
        from statsmodels.tsa.arima.model import ARIMA
        
        model = ARIMA(historical_data, order=(1,1,1))
        model_fit = model.fit()
        forecast = model_fit.forecast(steps=periods)
        return forecast.tolist()