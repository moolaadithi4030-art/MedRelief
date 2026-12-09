
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split

# 1. Load dataset
df = pd.read_csv("medrelief_dataset.csv")

X = df.drop(columns=["fulfilled"])
y = df["fulfilled"]

# 2. Recreate the test dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# 3. Load final calibrated model
model = joblib.load("medrelief_final_model.pkl")

# 4. Select five unseen test records
sample_requests = X_test.head(5)

# 5. Generate predictions
probabilities = model.predict_proba(sample_requests)[:, 1]

# 6. Display prediction results
print("\n========== MEDRELIEF PREDICTIONS ==========")

for index, probability in enumerate(probabilities):

    percentage = probability * 100

    if percentage >= 70:
        level = "High"
    elif percentage >= 40:
        level = "Medium"
    else:
        level = "Low"

    print(f"\nRequest {index + 1}")
    print("Equipment category:", sample_requests.iloc[index]["category"])
    print("Urgency:", sample_requests.iloc[index]["urgency"])
    print("Fulfilment likelihood:", round(percentage, 2), "%")
    print("Prediction level:", level)

print("\nPrediction testing completed!")
