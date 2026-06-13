# AI Fraud Detection + Analytics Dashboard

This project is an AI-powered financial security platform that monitors transactions and detects suspicious activities in real-time.

## Features
- **AI Fraud Detection**: Random Forest model trained on synthetic data.
- **Real-Time Analytics**: Dashboard built with React, Tailwind CSS, and Recharts.
- **RESTful API**: Fast and scalable backend powered by FastAPI.
- **Live Simulator**: Test the AI model directly from the UI.

## Getting Started

### 1. Train the ML Model
First, generate the synthetic dataset and train the AI model.
```bash
cd ml_model
python train_model.py
```
This will generate `dataset/fraud.csv` and `ml_model/fraud_model.pkl`.

### 2. Start the Backend API
```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```
The API will be running at `http://127.0.0.1:8000`.

### 3. Start the Frontend Dashboard
```bash
cd frontend
npm install
npm run dev
```
The dashboard will be running at `http://localhost:5173`.
