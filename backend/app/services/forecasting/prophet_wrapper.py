class ProphetWrapper:
    def predict(self, df, periods=30):
        # Simplified Prophet for practice
        try:
            from prophet import Prophet
            model = Prophet()
            model.fit(df)
            future = model.make_future_dataframe(periods=periods)
            forecast = model.predict(future)
            return forecast['yhat'].tail(periods).tolist()
        except:
            # Fallback if prophet not installed
            return [100] * periods