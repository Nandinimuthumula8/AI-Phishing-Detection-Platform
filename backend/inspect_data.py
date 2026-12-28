
import pandas as pd

# Load the phishing dataset
df = pd.read_csv("PhiUSIIL_Phishing_URL_Dataset.csv")

# Display dataset information
print("Dataset Shape:")
print(df.shape)

print("\nColumn Names:")
print(df.columns.tolist())

print("\nFirst 5 Rows:")
print(df.head())

print("\nMissing Values:")
print(df.isnull().sum())

print("\nLabel Distribution:")
print(df["label"].value_counts())

print("\nURL Data Type:")
print(df["URL"].dtype)

print("\nSample URLs:")
print(df["URL"].head(10).to_string(index=False))

print("\nFirst 20 Feature Names:")
print(df.columns[:20].tolist())
