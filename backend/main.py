from urllib.parse import urlparse
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import joblib

from feature_extraction import extract_features
from database import create_table, save_scan, get_scan_history

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("phishing_model.pkl")

# Create database table when backend starts
create_table()


@app.get("/")
def home():
    return {
        "message": "PhishGuard AI Backend is running!"
    }


@app.get("/scan")
def scan_url(url: str):

    url = url.strip()

    if not url:
        return {
            "message": "Please enter a URL"
        }

    # Add https if the user doesn't provide a scheme
    if not url.startswith(("http://", "https://")):
        url = "https://" + url

    parsed_url = urlparse(url)

    # Validate URL format
    if not parsed_url.hostname or "." not in parsed_url.hostname:
        return {
            "message": "Please enter a valid website URL"
        }

    features = extract_features(url)
    prediction = model.predict([features])[0]

    if prediction == 1:
        result = "Potential Phishing"
        risk = "High"
    else:
        result = "Likely Safe"
        risk = "Low"

    save_scan(url, result, risk)

    return {
        "url": url,
        "prediction": result,
        "risk": risk,
        "message": "URL analysis completed successfully!"
    }

    features = extract_features(url)
    prediction = model.predict([features])[0]

    if prediction == 1:
        result = "Potential Phishing"
        risk = "High"
    else:
        result = "Likely Safe"
        risk = "Low"

    # Save scan result in SQLite
    save_scan(url, result, risk)

    return {
        "url": url,
        "prediction": result,
        "risk": risk,
        "message": "URL analysis completed successfully!"
    }


@app.get("/history")
def scan_history():

    records = get_scan_history()

    return [
        {
            "id": record[0],
            "url": record[1],
            "prediction": record[2],
            "risk": record[3],
            "scan_time": record[4]
        }
        for record in records
    ]
