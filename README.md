# 🛡️ PhishGuard AI – AI-Powered Phishing Detection & Awareness Platform

PhishGuard AI is a web-based cybersecurity project that uses Machine Learning to analyse URLs and identify potentially phishing websites.

The platform provides URL scanning, risk classification, scan history, and cybersecurity awareness tips through a user-friendly dashboard.

## ✨ Features

- **URL Scanner:** Enter a website URL to analyse it.
- **Machine Learning Detection:** Uses a Random Forest classification model.
- **Risk Classification:** Displays whether a URL is likely safe or phishing.
- **Scan History:** Stores and displays previous scan results.
- **Dashboard:** Shows scan statistics and a visual chart.
- **Awareness Tips:** Provides basic phishing prevention guidance.

## 🛠️ Technologies Used

**Frontend**
- React.js
- CSS
- Chart.js

**Backend**
- Python
- FastAPI
- SQLite

**Machine Learning**
- Pandas
- NumPy
- Scikit-learn
- Random Forest Classifier

## 📂 Project Structure

```text
AI-Phishing-Detection-Platform/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── feature_extraction.py
│   ├── prepare_data.py
│   ├── train_model.py
│   └── phishing_model.pkl
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       └── App.css
│
└── README.md
```

## 🚀 How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Nandinimuthumula8/AI-Phishing-Detection-Platform.git
```

### 2. Start the backend

```bash
cd AI-Phishing-Detection-Platform/backend
python -m venv venv
venv\Scripts\activate
pip install pandas numpy scikit-learn joblib fastapi uvicorn
python -m uvicorn main:app --reload
```

Backend runs at: `http://127.0.0.1:8000`

### 3. Start the frontend

Open another terminal:

```bash
cd AI-Phishing-Detection-Platform/frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

## 📊 Model Evaluation

The Random Forest model achieved **99.56% accuracy** on the held-out test split of the selected dataset.

This is a dataset-based evaluation result and does not guarantee the same accuracy on real-world URLs.

## ⚠️ Disclaimer

PhishGuard AI is an educational cybersecurity project. A URL classified as likely safe is not guaranteed to be safe. Always verify website addresses before sharing personal or financial information.

## 👩‍💻 Author

**Nandini Reddy**

Cybersecurity Student | Interested in Software Development and Cybersecurity
