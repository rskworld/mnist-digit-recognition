import os
import numpy as np
from flask import Flask, render_template, request, jsonify, send_from_directory
from werkzeug.utils import secure_filename
from PIL import Image
import tensorflow as tf
from tensorflow import keras
import datetime
import base64
import io

# Initialize Flask app
app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Ensure upload directory exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# User information
USER_INFO = {
    'name': 'Molla Samser',
    'email': 'help@rskworld.in',
    'phone': '+91 9330539277',
    'website': 'rskworld.in'
}

# Project information
PROJECT_INFO = {
    'name': 'Handwritten Digit Recognition',
    'description': 'A web application that recognizes handwritten digits using a deep learning model trained on the MNIST dataset.',
    'version': '1.0.0',
    'author': 'Molla Samser',
    'github_repo': 'https://github.com/rskworld/mnist-digit-recognition',
    'icon': 'fas fa-brain',  # Icon for the project
    'category': 'AI/ML Projects',
    'difficulty': 'Intermediate',
    'technologies': ['Python', 'Flask', 'TensorFlow', 'Keras', 'Bootstrap', 'JavaScript'],
    'features': [
        'Live digit recognition on an HTML canvas',
        'Real-time prediction with confidence scores',
        'Responsive design for desktop and mobile',
        'Interactive drawing interface',
        'Model trained on the MNIST dataset'
    ],
    'full_description': 'This project demonstrates a complete pipeline for a machine learning application. It includes a Python backend using Flask to serve a pre-trained TensorFlow/Keras model, and a responsive frontend that allows users to draw a digit and get an instant prediction. The model is a Convolutional Neural Network (CNN) trained on the famous MNIST dataset of handwritten digits.'
}

# Global model variable
model = None

@app.context_processor
def inject_global_vars():
    """Inject global variables into all templates."""
    return {
        'user': USER_INFO,
        'project': PROJECT_INFO,
        'now': datetime.datetime.utcnow()
    }

def load_model():
    """Load the pre-trained MNIST model."""
    global model
    try:
        model = keras.models.load_model('models/mnist_model.h5')
        print("Model loaded successfully")
        return True
    except Exception as e:
        print(f"Error loading model: {e}")
        return False

# Load model when the app starts
model_loaded = load_model()

# Routes
@app.route('/')
def home():
    """Render the home page."""
    return render_template('index.html', model_loaded=model_loaded)

@app.route('/predict', methods=['POST'])
def predict():
    """Handle digit prediction from base64 image data."""
    data = request.get_json()
    if not data or 'image' not in data:
        return jsonify({'error': 'No image data provided'}), 400

    try:
        # Decode the base64 image data
        image_data = data['image'].split(',')[1]
        image_bytes = base64.b64decode(image_data)

        # Process the image from bytes
        img = Image.open(io.BytesIO(image_bytes)).convert('L')  # Convert to grayscale
        img = img.resize((28, 28))  # Resize to 28x28
        img_array = np.array(img) / 255.0  # Normalize

        # The canvas has a white background and black drawing, while MNIST has a black background
        # and white digits. We need to invert the colors for the model.
        # We check the mean pixel value. A mostly white image will have a high mean.
        if np.mean(img_array) > 0.5:
            img_array = 1.0 - img_array

        img_array = img_array.reshape(1, 28, 28, 1)  # Reshape for model input

        # Make prediction
        if model:
            prediction = model.predict(img_array)
            predicted_digit = int(np.argmax(prediction[0]))
            confidence = float(np.max(prediction[0]))

            return jsonify({
                'digit': predicted_digit,
                'confidence': confidence
            })
        else:
            return jsonify({'error': 'Model not loaded'}), 500

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/static/<path:filename>')
def serve_static(filename):
    """Serve static files."""
    return send_from_directory('static', filename)

@app.route('/favicon.ico')
def favicon():
    """Serve the favicon."""
    return send_from_directory('static', 'favicon.ico', mimetype='image/vnd.microsoft.icon')

# Error handlers
@app.errorhandler(404)
def page_not_found(e):
    """Handle 404 errors."""
    return render_template('404.html'), 404

@app.errorhandler(500)
def internal_server_error(e):
    """Handle 500 errors."""
    return render_template('500.html'), 500

if __name__ == '__main__':
    # Create necessary directories
    os.makedirs('models', exist_ok=True)
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    
    # Run the app
    app.run(debug=True, host='0.0.0.0', port=5000)
