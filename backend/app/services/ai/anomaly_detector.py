import numpy as np

class AnomalyDetector:
    def detect_anomalies(self, demand_series, threshold=2):
        if len(demand_series) < 5:
            return []
        
        mean = np.mean(demand_series)
        std = np.std(demand_series)
        
        anomalies = []
        for i, value in enumerate(demand_series):
            z_score = (value - mean) / std if std > 0 else 0
            if abs(z_score) > threshold:
                anomalies.append({"index": i, "value": value, "z_score": z_score})
        
        return anomalies