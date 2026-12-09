
import pandas as pd
import matplotlib.pyplot as plt

# Load dataset
df = pd.read_csv("medrelief_dataset.csv")

print("\n========== DATASET OVERVIEW ==========")
print("Shape:", df.shape)
print("\nColumns:")
print(df.columns.tolist())

print("\n========== FIRST 5 RECORDS ==========")
print(df.head())

print("\n========== DATA TYPES ==========")
print(df.dtypes)

print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())

print("\n========== STATISTICAL SUMMARY ==========")
print(df.describe(include="all"))

print("\n========== TARGET DISTRIBUTION ==========")
print(df["fulfilled"].value_counts())
print(df["fulfilled"].value_counts(normalize=True) * 100)

# Plot target distribution
df["fulfilled"].value_counts().sort_index().plot(
    kind="bar",
    title="Request Fulfilment Distribution"
)
plt.xlabel("Fulfilled (0 = No, 1 = Yes)")
plt.ylabel("Number of Requests")
plt.tight_layout()
plt.savefig("target_distribution.png")
plt.show()

# Fulfilment by equipment category
pd.crosstab(
    df["category"],
    df["fulfilled"],
    normalize="index"
).plot(
    kind="bar",
    stacked=True,
    title="Fulfilment Rate by Equipment Category"
)
plt.ylabel("Proportion")
plt.tight_layout()
plt.savefig("category_fulfillment.png")
plt.show()

# Numeric feature correlations
numeric_df = df.select_dtypes(include="number")
correlation = numeric_df.corr()

print("\n========== CORRELATION ==========")
print(correlation)

plt.figure(figsize=(9, 6))
plt.imshow(correlation, cmap="coolwarm", aspect="auto")
plt.colorbar()
plt.xticks(
    range(len(correlation.columns)),
    correlation.columns,
    rotation=45,
    ha="right"
)
plt.yticks(range(len(correlation.columns)), correlation.columns)
plt.title("Feature Correlation Matrix")
plt.tight_layout()
plt.savefig("correlation_matrix.png")
plt.show()

print("\nEDA completed successfully!")
