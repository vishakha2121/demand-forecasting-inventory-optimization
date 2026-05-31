class WhatIfAnalyzer:
    def analyze(self, base_params, variations):
        results = {}
        for param_name, param_values in variations.items():
            results[param_name] = []
            for value in param_values:
                # Simulate with changed parameter
                result = {
                    "parameter": param_name,
                    "value": value,
                    "impact": value * 0.1  # Simplified impact calculation
                }
                results[param_name].append(result)
        return results