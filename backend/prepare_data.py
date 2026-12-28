
import pandas as pd
from feature_extraction import extract_features

# Load original dataset
df = pd.read_csv("PhiUSIIL_Phishing_URL_Dataset.csv")

# Extract URL features
X = df["URL"].apply(extract_features)

# Convert features into a DataFrame
X = pd.DataFrame(
    X.tolist(),
    columns=[
        "url_length",
        "dots",
        "hyphens",
        "digits",
        "special_chars",
        "subdomains",
        "https",
        "ip_address",
        "suspicious_words",
        "at_symbol"
    ]
)

# Convert labels
# Dataset: 1 = legitimate, 0 = phishing
# Model: 0 = legitimate, 1 = phishing
y = (df["label"] == 0).astype(int)

# Display results
print("Feature Dataset Shape:", X.shape)
print("\nLabel Distribution:")
print(y.value_counts())
print("\nFirst 5 Feature Rows:")
print(X.head())
