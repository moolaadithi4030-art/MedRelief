
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer

# 1. Load dataset
df = pd.read_csv("medrelief_dataset.csv")

print("Dataset loaded:", df.shape)

# 2. Separate input features and target
X = df.drop(columns=["fulfilled"])
y = df["fulfilled"]

print("\nInput features:")
print(X.head())

print("\nTarget:")
print(y.head())

# 3. Identify numerical and categorical columns
numeric_features = [
    "available_inventory",
    "competing_requests",
    "distance_km",
    "historical_fulfillment_rate"
]

categorical_features = [
    "category",
    "urgency"
]

# 4. Create numerical preprocessing
numeric_pipeline = Pipeline(steps=[
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler())
])

# 5. Create categorical preprocessing
categorical_pipeline = Pipeline(steps=[
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("encoder", OneHotEncoder(handle_unknown="ignore"))
])

# 6. Combine preprocessing
preprocessor = ColumnTransformer(transformers=[
    ("num", numeric_pipeline, numeric_features),
    ("cat", categorical_pipeline, categorical_features)
])

# 7. Split data into training and testing
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("\nTraining records:", len(X_train))
print("Testing records:", len(X_test))

# 8. Fit preprocessing only on training data
X_train_processed = preprocessor.fit_transform(X_train)

# 9. Transform testing data using training-fitted preprocessing
X_test_processed = preprocessor.transform(X_test)

print("\nProcessed training shape:", X_train_processed.shape)
print("Processed testing shape:", X_test_processed.shape)

print("\nPreprocessing completed successfully!")
