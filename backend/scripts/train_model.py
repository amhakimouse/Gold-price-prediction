import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn import metrics
import joblib
import os

def train_model():
    # Path to dataset
    data_path = os.path.join(os.path.dirname(__file__), '../../data/gld_price_data.csv')
    model_path = os.path.join(os.path.dirname(__file__), '../../models/random_forest.joblib')

    # Load data
    print(f"Loading data from {data_path}...")
    gold_data = pd.read_csv(data_path)

    # Preprocessing
    X = gold_data.drop(['Date', 'GLD'], axis=1)
    Y = gold_data['GLD']

    # Train-test split
    X_train, X_test, Y_train, Y_test = train_test_split(X, Y, test_size=0.2, random_state=2)

    # Model training
    print("Training RandomForestRegressor model...")
    regressor = RandomForestRegressor(n_estimators=100)
    regressor.fit(X_train, Y_train)

    # Evaluation
    test_data_prediction = regressor.predict(X_test)
    error_score = metrics.r2_score(Y_test, test_data_prediction)
    print(f"R-squared Error: {error_score}")

    # Save model
    print(f"Saving model to {model_path}...")
    os.makedirs(os.path.dirname(model_path), exist_ok=True)
    joblib.dump(regressor, model_path)
    print("Model saved successfully.")

if __name__ == "__main__":
    train_model()
