
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib
from pathlib import Path

# =================================
# 1. Create Flask Application
# =================================

app = Flask(__name__)
CORS(app)

# =================================
# 2. Load Machine Learning Model
# =================================

BASE_DIR = Path(__file__).resolve().parent

model = joblib.load(BASE_DIR / "best_model.pkl")

model_columns = joblib.load(BASE_DIR / "model_columns.pkl")

print("Machine Learning Model Loaded Successfully!")


# =================================
# 3. Home Route
# =================================

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "Bank Deposit Prediction API is Running!"
    })


# =================================
# 4. Health Check
# =================================

@app.route("/health", methods=["GET"])
def health():

    return jsonify({
        "status": "OK",
        "model_loaded": True
    })


# =================================
# 5. Prediction Route
# =================================

@app.route("/predict", methods=["POST"])
def predict():

    try:

        # Receive Customer Data
        data = request.get_json()

        if not isinstance(data, dict):
            return jsonify({
                "error": "Please send customer data as JSON"
            }), 400

        # Required Features
        required_columns = [
            "age",
            "job",
            "marital",
            "education",
            "default",
            "balance",
            "housing",
            "loan",
            "contact",
            "day",
            "month",
            "duration",
            "campaign",
            "pdays",
            "previous",
            "poutcome"
        ]

        # Check Missing Data
        missing = [
            col for col in required_columns
            if col not in data or data[col] is None or data[col] == ""
        ]

        if missing:
            return jsonify({
                "error": "Missing customer information",
                "missing_fields": missing
            }), 400

        # Check Numeric Values
        numeric_columns = [
            "age",
            "balance",
            "day",
            "duration",
            "campaign",
            "pdays",
            "previous"
        ]

        for col in numeric_columns:
            try:
                data[col] = float(data[col])
            except (ValueError, TypeError):
                return jsonify({
                    "error": f"{col} must be a number"
                }), 400

        # Create DataFrame
        customer = pd.DataFrame([data])[required_columns]

        # One-Hot Encoding
        customer = pd.get_dummies(
            customer,
            drop_first=True
        )

        # Match Training Columns
        customer = customer.reindex(
            columns=model_columns,
            fill_value=0
        )

        # Make Prediction
        prediction = int(model.predict(customer)[0])

        probability = float(
            model.predict_proba(customer)[0][1]
        )

        # Convert Prediction to Text
        result = "Yes" if prediction == 1 else "No"

        # Return Result
        return jsonify({
            "prediction": prediction,
            "result": result,
            "probability": round(probability * 100, 2),
            "message": (
                "Customer is predicted to subscribe to a deposit"
                if prediction == 1
                else "Customer is predicted not to subscribe to a deposit"
            )
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500


# =================================
# 6. Run Server
# =================================

if __name__ == "__main__":

    app.run(
        debug=True,
        port=5000
    )
