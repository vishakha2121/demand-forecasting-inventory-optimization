#!/usr/bin/env python3
import pickle
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor

def train_models():
    """Train and save ML models"""
    
    # Dummy training data
    X_train = np.random.rand(100, 5)
    y_train = np.random.rand(100)
    
    # Train models
    lr_model = LinearRegression()
    lr_model.fit(X_train, y_train)
    
    rf_model = RandomForestRegressor(n_estimators=100)
    rf_model.fit(X_train, y_train)
    
    # Save models
    with open('../backend/models/linear_regression.pkl', 'wb') as f:
        pickle.dump(lr_model, f)
    
    with open('../backend/models/random_forest.pkl', 'wb') as f:
        pickle.dump(rf_model, f)
    
    print("Models trained and saved successfully!")

if __name__ == "__main__":
    train_models()