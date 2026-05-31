import numpy as np
from .arima_model import ARIMAModel
from .exponential_smoothing import ExponentialSmoothingModel

class EnsembleForecast:
    def predict(self, data, periods=30):
        arima = ARIMAModel()
        ets = ExponentialSmoothingModel()
        
        forecast1 = arima.predict(data, periods)
        forecast2 = ets.predict(data, periods)
        
        # Weighted average
        ensemble = [0.6*f1 + 0.4*f2 for f1, f2 in zip(forecast1, forecast2)]
        return ensemble