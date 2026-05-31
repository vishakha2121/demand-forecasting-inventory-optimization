class ExponentialSmoothingModel:
    def predict(self, data, periods=30, alpha=0.3):
        if not data:
            return [100] * periods
        
        forecast = []
        last = data[-1]
        for i in range(periods):
            forecast.append(last)
            last = alpha * data[-1] + (1 - alpha) * last
        return forecast