import os
import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime, timedelta
import asyncio

app = FastAPI(title="AI Fraud Detection API")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model
MODEL_PATH = os.path.join(os.path.dirname(__file__), '../ml_model/fraud_model.pkl')
DATASET_PATH = os.path.join(os.path.dirname(__file__), '../dataset/fraud.csv')

model_data = None
if os.path.exists(MODEL_PATH):
    model_data = joblib.load(MODEL_PATH)
    print("Model loaded successfully.")
else:
    print("Warning: Model not found. Run train_model.py first.")

# Simulated global state
SIMULATED_TOTAL_TX = 5000
SIMULATED_FRAUD_TX = 428
SIMULATED_RECENT_TX = []

class TransactionRequest(BaseModel):
    amount: float
    location: str
    device: str
    failed_logins: int

class TransactionResponse(BaseModel):
    is_fraud: bool
    risk_score: float
    risk_level: str

@app.get("/")
def home():
    return {"message": "Fraud Detection API is running"}

@app.post("/predict", response_model=TransactionResponse)
def predict_fraud(transaction: TransactionRequest):
    if not model_data:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    model = model_data['model']
    le_loc = model_data['le_loc']
    le_dev = model_data['le_dev']
    
    # Handle unknown labels gracefully
    try:
        loc_enc = le_loc.transform([transaction.location])[0]
    except ValueError:
        # Fallback for unknown location
        loc_enc = le_loc.transform(['Unknown'])[0] if 'Unknown' in le_loc.classes_ else 0
        
    try:
        dev_enc = le_dev.transform([transaction.device])[0]
    except ValueError:
        dev_enc = le_dev.transform(['Unknown'])[0] if 'Unknown' in le_dev.classes_ else 0

    # Prepare features
    features = pd.DataFrame([{
        'amount': transaction.amount,
        'location_enc': loc_enc,
        'device_enc': dev_enc,
        'failed_logins': transaction.failed_logins
    }])
    
    # Predict
    prob = model.predict_proba(features)[0][1] # Probability of class 1 (Fraud)
    is_fraud = bool(prob > 0.5)
    risk_score = prob * 100
    
    if risk_score <= 30:
        risk_level = "Low"
    elif risk_score <= 70:
        risk_level = "Medium"
    else:
        risk_level = "High"
        
    global SIMULATED_TOTAL_TX, SIMULATED_FRAUD_TX, SIMULATED_RECENT_TX
    SIMULATED_TOTAL_TX += 1
    if is_fraud:
        SIMULATED_FRAUD_TX += 1
        
    SIMULATED_RECENT_TX.insert(0, {
        "id": f"TXN{random.randint(10000, 99999)}",
        "location": transaction.location,
        "device": transaction.device,
        "amount": f"{transaction.amount:,.2f}",
        "is_fraud": is_fraud,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })
    SIMULATED_RECENT_TX = SIMULATED_RECENT_TX[:50]
        
    return TransactionResponse(
        is_fraud=is_fraud,
        risk_score=risk_score,
        risk_level=risk_level
    )

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(live_transaction_simulator())

async def live_transaction_simulator():
    global SIMULATED_TOTAL_TX, SIMULATED_FRAUD_TX, SIMULATED_RECENT_TX
    while True:
        await asyncio.sleep(random.uniform(2.0, 4.0)) # Generate a transaction every 2-4 seconds
        if not model_data:
            continue
            
        amount = round(random.uniform(10.0, 15000.0), 2)
        if random.random() < 0.05:
            amount = round(random.uniform(20000.0, 80000.0), 2)
            
        location = random.choice(['Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai', 'Pune', 'Hyderabad', 'Unknown', 'Russia', 'Nigeria'])
        device = random.choice(['Android', 'iOS', 'Windows', 'Mac', 'Unknown'])
        failed_logins = 0
        if random.random() < 0.1:
            failed_logins = random.randint(1, 4)
            
        try:
            model = model_data['model']
            le_loc = model_data['le_loc']
            le_dev = model_data['le_dev']
            
            try:
                loc_enc = le_loc.transform([location])[0]
            except ValueError:
                loc_enc = le_loc.transform(['Unknown'])[0] if 'Unknown' in le_loc.classes_ else 0
                
            try:
                dev_enc = le_dev.transform([device])[0]
            except ValueError:
                dev_enc = le_dev.transform(['Unknown'])[0] if 'Unknown' in le_dev.classes_ else 0

            features = pd.DataFrame([{
                'amount': amount,
                'location_enc': loc_enc,
                'device_enc': dev_enc,
                'failed_logins': failed_logins
            }])
            
            prob = model.predict_proba(features)[0][1]
            is_fraud = bool(prob > 0.5)
            
            SIMULATED_TOTAL_TX += 1
            if is_fraud:
                SIMULATED_FRAUD_TX += 1
                
            SIMULATED_RECENT_TX.insert(0, {
                "id": f"TXN{random.randint(10000, 99999)}",
                "location": location,
                "device": device,
                "amount": f"{amount:,.2f}",
                "is_fraud": is_fraud,
                "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            })
            SIMULATED_RECENT_TX = SIMULATED_RECENT_TX[:50]
        except Exception:
            pass

@app.get("/dashboard-stats")
def get_dashboard_stats():
    global SIMULATED_TOTAL_TX, SIMULATED_FRAUD_TX
    
    # Initialize from dataset if available and haven't simulated any yet
    if os.path.exists(DATASET_PATH) and SIMULATED_TOTAL_TX == 5000:
        try:
            df = pd.read_csv(DATASET_PATH)
            SIMULATED_TOTAL_TX = len(df)
            SIMULATED_FRAUD_TX = int(df['is_fraud'].sum())
        except Exception:
            pass

    total_tx = SIMULATED_TOTAL_TX
    fraud_tx = SIMULATED_FRAUD_TX
        
    safe_tx = total_tx - fraud_tx
    risk_alerts = int(fraud_tx * 1.2) # Some medium risk ones
    fraud_rate = (fraud_tx / total_tx * 100) if total_tx > 0 else 0
    
    # Generate some trend data
    trend_data = []
    base_date = datetime.now() - timedelta(days=30)
    for i in range(30):
        date_str = (base_date + timedelta(days=i)).strftime("%Y-%m-%d")
        trend_data.append({
            "date": date_str,
            "fraud": random.randint(2, 15),
            "safe": random.randint(100, 300)
        })
        
    def generate_sparkline(base, count=10):
        return [max(0, base + random.uniform(-base*0.2, base*0.2)) for _ in range(count)]
        
    return {
        "summary": {
            "total_transactions": {
                "value": total_tx, 
                "change": "+12.5% vs last 30 days", 
                "sparkline": generate_sparkline(500)
            },
            "fraud_detected": {
                "value": fraud_tx, 
                "change": "+8.2% vs last 30 days", 
                "sparkline": generate_sparkline(40)
            },
            "safe_payments": {
                "value": safe_tx, 
                "change": "+14.3% vs last 30 days", 
                "sparkline": generate_sparkline(460)
            },
            "risk_alerts": {
                "value": risk_alerts, 
                "change": "+5.7% vs last 30 days", 
                "sparkline": generate_sparkline(50)
            },
            "fraud_rate": {
                "value": f"{fraud_rate:.2f}%", 
                "change": "-2.1% vs last 30 days", 
                "sparkline": generate_sparkline(8)
            }
        },
        "trends": trend_data,
        "location_risks": [
            {"name": "Russia", "value": 78, "level": "High"},
            {"name": "Nigeria", "value": 65, "level": "High"},
            {"name": "Unknown", "value": 53, "level": "Medium"},
            {"name": "Delhi", "value": 22, "level": "Medium"},
            {"name": "Mumbai", "value": 12, "level": "Low"}
        ],
        "insights": [
            {"title": "Fraud Spike", "desc": "Fraud cases increased 8.2% in last 7 days", "icon": "trending-up"},
            {"title": "Top Risk Location", "desc": "Russia has highest fraud incidents", "icon": "globe"},
            {"title": "Most At Risk Device", "desc": "Android devices show higher fraud rate", "icon": "smartphone"},
            {"title": "Best Performing Model", "desc": "AI Model v2.4.1 accuracy is 96.7%", "icon": "cpu"},
            {"title": "Recommended Action", "desc": "Monitor high risk locations and unknown devices", "icon": "target"}
        ]
    }

@app.get("/recent-transactions")
def get_recent_transactions():
    global SIMULATED_RECENT_TX
    
    # Initialize mock recent tx if empty
    if not SIMULATED_RECENT_TX:
        if os.path.exists(DATASET_PATH):
            try:
                df = pd.read_csv(DATASET_PATH)
                recent = df.tail(10).copy()
                recent['id'] = [f"TXN{random.randint(10000, 99999)}" for _ in range(10)]
                recent['timestamp'] = [(datetime.now() - timedelta(minutes=random.randint(1, 60))).strftime("%Y-%m-%d %H:%M:%S") for _ in range(10)]
                recent = recent.iloc[::-1]
                SIMULATED_RECENT_TX = recent.to_dict(orient='records')
            except Exception:
                pass
                
        # If still empty (no dataset), generate some random ones
        if not SIMULATED_RECENT_TX:
            SIMULATED_RECENT_TX = [
                {"id": f"TXN{random.randint(10000, 99999)}", "location": "Mumbai", "device": "Mac", "amount": "4,547.97", "is_fraud": False, "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")},
                {"id": f"TXN{random.randint(10000, 99999)}", "location": "Bangalore", "device": "Windows", "amount": "8,457.18", "is_fraud": False, "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")},
                {"id": f"TXN{random.randint(10000, 99999)}", "location": "Russia", "device": "Android", "amount": "1,986.32", "is_fraud": True, "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")},
                {"id": f"TXN{random.randint(10000, 99999)}", "location": "Unknown", "device": "Windows", "amount": "635.65", "is_fraud": False, "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")},
                {"id": f"TXN{random.randint(10000, 99999)}", "location": "Unknown", "device": "Android", "amount": "11,384.46", "is_fraud": False, "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")},
            ]
            
    return SIMULATED_RECENT_TX

# Serve React Build Files
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

# Mount the 'assets' directory from Vite build
app.mount("/assets", StaticFiles(directory=os.path.join(os.path.dirname(__file__), '../frontend/dist/assets')), name="assets")

# Serve the index.html on root and handle client-side routing
@app.get("/{full_path:path}")
def serve_react_app(full_path: str):
    # If the user asks for a specific API route, it will be handled by the other endpoints defined above.
    # If the route doesn't exist, we serve index.html
    return FileResponse(os.path.join(os.path.dirname(__file__), '../frontend/dist/index.html'))

