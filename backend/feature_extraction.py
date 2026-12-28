
import re
from urllib.parse import urlparse

def extract_features(url):
    url = url.strip()

    # Normalize URL format
    if not url.startswith(("http://", "https://")):
        url = "https://" + url

    parsed = urlparse(url)
    domain = parsed.netloc.split("@")[-1].split(":")[0].lower()

    suspicious_words = [
        "login", "verify", "update",
        "secure", "account", "bank",
        "signin", "password"
    ]

    features = [
        len(url),
        url.count("."),
        url.count("-"),
        sum(char.isdigit() for char in url),
        sum(not char.isalnum() for char in url),
        max(0, len(domain.split(".")) - 2),
        1 if parsed.scheme == "https" else 0,
        1 if re.fullmatch(r"\d{1,3}(?:\.\d{1,3}){3}", domain) else 0,
        sum(word in url.lower() for word in suspicious_words),
        1 if "@" in url else 0
    ]

    return features
