# 🏦 BankVision
### AI-Powered Bank Deposit Prediction System

## 📌 Project Overview
BankVision is a Machine Learning web application that predicts whether a bank customer is likely to subscribe to a term deposit.

The system helps banking marketing teams make data-driven decisions by analyzing customer information and predicting subscription probability.

## 🎯 Problem Statement
Banks need to identify customers who are more likely to subscribe to term deposit campaigns. Contacting all customers without proper targeting can waste time and marketing resources.

BankVision addresses this challenge using Machine Learning classification models.

## 🎯 Project Objectives
- Predict customer term deposit subscriptions.
- Improve customer targeting.
- Support data-driven marketing decisions.
- Compare different Machine Learning algorithms.
- Provide an easy-to-use web application.

## 🛠️ Technologies Used

### Machine Learning
- Python
- Pandas
- NumPy
- Scikit-learn
- Joblib

### Backend
- Flask
- Flask-CORS
- REST API

### Frontend
- HTML
- CSS
- JavaScript

## 🤖 Machine Learning Models
The project evaluates the following classification algorithms:
1. Logistic Regression
2. K-Nearest Neighbors (KNN)
3. Decision Tree
4. Random Forest
5. Support Vector Machine (SVM)

The selected model is saved and integrated into the Flask backend.

## ✨ Main Features
- Customer data input form.
- Bank deposit subscription prediction.
- Prediction probability.
- Interactive dashboard.
- Customer management.
- Prediction history.
- Analytics dashboard.
- CSV export.

## 📂 Project Structure

```text
BankDepositProject/
│
├── app.py
├── best_model.pkl
├── model_columns.pkl
├── requirements.txt
├── bank.ipynb
│
├── BankVision/
│   └── BankVision/
│       ├── home.html
│       ├── index.html
│       ├── css/
│       │   └── style.css
│       ├── js/
│       │   └── script.js
│       └── pages/
│           ├── about.html
│           ├── analytics.html
│           ├── customers.html
│           ├── history.html
│           ├── predict.html
│           └── result.html
│
└── README.md
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/menaelsharqawy/BankVision.git
```

Navigate to the project directory:

```bash
cd BankVision
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

## ▶️ Running the Application

Start the Flask backend:

```bash
python app.py
```

The backend runs locally on port 5000 by default.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API status |
| GET | /health | Health check |
| POST | /predict | Predict customer subscription |

## 📊 Model Evaluation
The models are evaluated using:
- Accuracy
- Precision
- Recall
- F1-Score
- Confusion Matrix

## ⚠️ Limitations
- Predictions depend on the training dataset.
- Results are estimates, not guaranteed outcomes.
- Model performance may change with different customer populations.
- Further testing and security validation are required before real banking deployment.

## 👥 Team Members
Add the names of all project team members and their contributions here.

## 📸 Screenshots
Application screenshots will be added here.

## 📄 License
Academic project developed for educational purposes.