from flask import Flask, request, jsonify, render_template, send_from_directory
import joblib
import numpy as np
import os

app = Flask(__name__, 
            static_folder='Frontend',  # Set 'Frontend' as the static folder for JS, CSS, etc.
            template_folder='Frontend')  # Set 'Frontend' as the template folder for HTML files

# Load the trained XGBoost model
model = joblib.load('fraud_detection_xgb_model.joblib')  # Ensure the model file name is correct

# Route to serve the main page
@app.route('/')
def index():
    return render_template('frontend.html')

# Route to serve static files from the 'Frontend' folder
@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory(app.static_folder, filename)

# Prediction route
@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()

    # Assuming the data comes as a dictionary, extract features
    features = [
        data['sender_account_id'],
        data['receiver_account_id'],
        data['transaction_amount'],
        # Add other features as needed
    ]
    
    # Convert to numpy array
    features = np.array(features).reshape(1, -1)

    # Make prediction
    prediction = model.predict(features)
    probability = model.predict_proba(features)

    return jsonify({'prediction': int(prediction[0]), 'probability': probability[0].tolist()})

if __name__ == '__main__':
    app.run(debug=True)
