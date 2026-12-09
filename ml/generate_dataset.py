
import numpy as np
import pandas as pd

np.random.seed(42)

N = 5000

categories = [
    "Wheelchair",
    "Oxygen Concentrator",
    "Hospital Bed",
    "Walker",
    "Crutches",
    "Nebulizer",
    "Monitor"
]

data = pd.DataFrame({
    "category": np.random.choice(categories, N),
    "available_inventory": np.random.randint(0, 20, N),
    "competing_requests": np.random.randint(0, 25, N),
    "urgency": np.random.choice(
        ["Low", "Medium", "High", "Critical"], N
    ),
    "distance_km": np.random.uniform(1, 500, N),
    "historical_fulfillment_rate": np.random.uniform(0.1, 1.0, N)
})

# Create a simulated fulfilment probability
urgency_score = data["urgency"].map({
    "Low": 0.0,
    "Medium": 0.15,
    "High": 0.30,
    "Critical": 0.40
})

inventory_score = (
    data["available_inventory"] * 0.12
    - data["competing_requests"] * 0.07
)

distance_score = -data["distance_km"] * 0.002

history_score = (
    data["historical_fulfillment_rate"] * 1.5
)

score = (
    inventory_score
    + urgency_score
    + distance_score
    + history_score
    - 0.8
)

probability = 1 / (1 + np.exp(-score))

data["fulfilled"] = np.random.binomial(1, probability)

data.to_csv("medrelief_dataset.csv", index=False)

print("Dataset generated successfully!")
print("Dataset shape:", data.shape)
print("\nSample records:")
print(data.head())

print("\nTarget distribution:")
print(data["fulfilled"].value_counts(normalize=True))
