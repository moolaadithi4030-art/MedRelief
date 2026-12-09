
import pandas as pd
import joblib
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.inspection import permutation_importance
from sklearn.metrics import roc_auc_score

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

# 3. Load calibrated model
model = joblib.load("medrelief_final_model.pkl")

# 4. Calculate original model performance
predictions = model.predict_proba(X_test)[:, 1]

original_auc = roc_auc_score(
    y_test,
    predictions
)

print("Original Test ROC-AUC:", round(original_auc, 4))

# 5. Calculate permutation importance
print("\nCalculating feature importance...")

importance = permutation_importance(
    model,
    X_test,
    y_test,
    scoring="roc_auc",
    n_repeats=10,
    random_state=42,
    n_jobs=-1
)

# 6. Create importance table
importance_df = pd.DataFrame({
    "Feature": X.columns,
    "Importance": importance.importances_mean,
    "Std": importance.importances_std
})

importance_df = importance_df.sort_values(
    by="Importance",
    ascending=False
)

print("\n========== FEATURE IMPORTANCE ==========")
print(importance_df.round(4).to_string(index=False))

# 7. Save results
importance_df.to_csv(
    "feature_importance.csv",
    index=False
)

# 8. Plot feature importance
plt.figure(figsize=(10, 6))

plt.barh(
    importance_df["Feature"],
    importance_df["Importance"],
    xerr=importance_df["Std"]
)

plt.xlabel("Decrease in ROC-AUC")
plt.ylabel("Features")

plt.title("MedRelief - Feature Importance")

plt.gca().invert_yaxis()

plt.tight_layout()

plt.savefig("feature_importance.png")

plt.show()

print("\nFeature importance analysis completed!")
