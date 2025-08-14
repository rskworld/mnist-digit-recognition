# MNIST Handwritten Digit Recognition

[![Python](https://img.shields.io/badge/Python-3.8%2B-blue)](https://www.python.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-orange)](https://www.tensorflow.org/)
[![Flask](https://img.shields.io/badge/Flask-2.0.1-green)](https://flask.palletsprojects.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A sophisticated web application that recognizes handwritten digits using a Convolutional Neural Network (CNN) trained on the MNIST dataset. This project is a self-contained pipeline for machine learning applications, demonstrating how to train, evaluate, and deploy a deep learning model. The application provides an interactive interface for real-time digit recognition, showcasing the power of deep learning in computer vision.

![Demo](static/images/mnist-digit-recognition.png)

## Features

### Interactive Interface
- **Drawing Canvas**: Draw digits with mouse or touch input
- **Real-time Prediction**: Instant digit recognition as you draw
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Clear & Reset**: Easily clear the canvas or reset predictions

### Machine Learning
- **CNN Architecture**: Custom Convolutional Neural Network
- **High Accuracy**: Trained on 60,000+ MNIST samples
- **Model Persistence**: Save and load trained models
- **Training Visualization**: Track model performance with accuracy/loss plots

### Developer Tools
- **RESTful API**: Simple endpoint for digit recognition
- **Modular Code**: Well-structured and documented
- **Training Script**: Easy model retraining with customizable parameters
- **Error Handling**: Comprehensive error handling and logging

## Quick Start

### Prerequisites
- Python 3.8+
- pip (Python package manager)
- Git (optional)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/rskworld/mnist-digit-recognition.git
   cd mnist-digit-recognition
   ```

2. **Set up a virtual environment**:
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate
   
   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## Project Structure

```
mnist-digit-recognition/
├── app.py                 # Main Flask application
├── train_model.py         # Model training and evaluation
├── requirements.txt       # Python dependencies
├── README.md              # Project documentation
├── models/                # Trained models directory
│   └── mnist_model.h5     # Pre-trained CNN model
├── static/                # Static files
│   ├── css/
│   │   └── style.css     # Custom styles
│   ├── js/
│   │   └── main.js       # Frontend interactivity
│   └── images/           # Training plots and assets
└── templates/            # HTML templates
    ├── includes/         # Reusable components
    │   ├── contact_section.html
    │   └── footer.html
    ├── 404.html         # Custom error page
    ├── 500.html         # Server error page
    ├── base.html        # Base template
    └── index.html       # Main application page
```

## Model Training

To train your own model:

```bash
python train_model.py \
    --epochs 10 \
    --batch_size 128 \
    --model_save_path models/custom_model.h5 \
    --plot_path static/images/training_plot.png
```

### Training Parameters
- `--epochs`: Number of training epochs (default: 10)
- `--batch_size`: Batch size for training (default: 128)
- `--model_save_path`: Path to save the trained model
- `--plot_path`: Path to save training history plot

## Running the Application

### Development Mode
```bash
python app.py
```
Access the application at: http://localhost:5000

### Production Deployment
For production, use Gunicorn with Nginx:

```bash
# Install Gunicorn
pip install gunicorn

# Run with Gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

## API Usage

### Predict Endpoint

**POST** `/predict`

**Request Body**:
```json
{
    "image": "base64_encoded_image_data"
}
```

**Response**:
```json
{
    "prediction": 7,
    "confidence": 0.9987,
    "status": "success"
}
```

## Model Performance

- **Training Accuracy**: 99.2%
- **Validation Accuracy**: 99.1%
- **Test Accuracy**: 98.9%

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

- **Molla Samser**
- Website: [rskworld.in](https://rskworld.in)
- Email: help@rskworld.in
- Phone: +91 9330539277

## Acknowledgments

- MNIST dataset creators
- TensorFlow and Keras teams
- Flask community
- All open-source contributors

---

<div align="center">
  Made with ❤️ by <a href="https://rskworld.in">RSK World</a>
</div>
