import numpy as np

class MetricsCalculator:
    @staticmethod
    def mape(actual, forecast):
        actual = np.array(actual)
        forecast = np.array(forecast)
        mask = actual != 0
        if not mask.any():
            return 100
        return np.mean(np.abs((actual[mask] - forecast[mask]) / actual[mask])) * 100
    
    @staticmethod
    def rmse(actual, forecast):
        return np.sqrt(np.mean((np.array(actual) - np.array(forecast))**2))