
import pandas as pd
import numpy as np
import joblib
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.calibration import CalibratedClassifierCV, calibration_curve
from sklearn.metrics import brier_score_loss, roc_auc_score

# 1. Load dataset
df = pd.read_csv("medrelief_dataset.csv")

X = df.drop(columns=["fulfilled"])
y = df["fulfilled"]

# 2. Recreate the same train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# 3. Load tuned Logistic Regression model
base_model = joblib.load("logistic_regression_tuned.pkl")

# 4. Create calibrated model
calibrated_model = CalibratedClassifierCV(
    estimator=base_model,
    method="sigmoid",
    cv=5
)

# 5. Fit calibration using training data
print("Calibrating Logistic Regression...")

calibrated_model.fit(X_train, y_train)

# 6. Get probabilities from both models
original_probabilities = base_model.predict_proba(X_test)[:, 1]

calibrated_probabilities = (
    calibrated_model.predict_proba(X_test)[:, 1]
)

# 7. Calculate Brier scores
original_brier = brier_score_loss(
    y_test,
    original_probabilities
)

calibrated_brier = brier_score_loss(
    y_test,
    calibrated_probabilities
)

# 8. Calculate ROC-AUC
original_auc = roc_auc_score(
    y_test,
    original_probabilities
)

calibrated_auc = roc_auc_score(
    y_test,
    calibrated_probabilities
)

print("\n========== CALIBRATION RESULTS ==========")

print("Original Brier Score:", round(original_brier, 4))
print("Calibrated Brier Score:", round(calibrated_brier, 4))

print("Original ROC-AUC:", round(original_auc, 4))
print("Calibrated ROC-AUC:", round(calibrated_auc, 4))

# 9. Generate calibration curve
original_fraction, original_mean = calibration_curve(
    y_test,
    original_probabilities,
    n_bins=10
)

calibrated_fraction, calibrated_mean = calibration_curve(
    y_test,
    calibrated_probabilities,
    n_bins=10
)

plt.figure(figsize=(8, 6))

plt.plot(
    original_mean,
    original_fraction,
    marker="o",
    label="Original Model"
)

plt.plot(
    calibrated_mean,
    calibrated_fraction,
    marker="s",
    label="Calibrated Model"
)

plt.plot(
    [0, 1],
    [0, 1],
    linestyle="--",
    label="Perfect Calibration"
)

plt.xlabel("Mean Predicted Probability")
plt.ylabel("Actual Fulfilment Rate")
plt.title("MedRelief - Probability Calibration")
plt.legend()
plt.grid(alpha=0.3)
plt.tight_layout()

plt.savefig("calibration_curve.png")
plt.show()

# 10. Save calibrated model
joblib.dump(
    calibrated_model,
    "medrelief_final_model.pkl"
)

print("\nCalibrated model saved successfully!")
