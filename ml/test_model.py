import joblib

# Load the saved model
model = joblib.load("logistic_regression_tuned.pkl")

print("Model loaded successfully!")
print("Model details:")
print(model)