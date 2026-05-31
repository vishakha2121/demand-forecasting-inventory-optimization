import pandas as pd
import numpy as np

class DataProcessor:
    @staticmethod
    def clean_demand_data(df):
        df = df.dropna(subset=['quantity_sold'])
        df['quantity_sold'] = df['quantity_sold'].clip(lower=0)
        df['date'] = pd.to_datetime(df['date'])
        return df
    
    @staticmethod
    def aggregate_weekly(df):
        df['week'] = df['date'].dt.isocalendar().week
        weekly = df.groupby('week')['quantity_sold'].sum().reset_index()
        return weekly