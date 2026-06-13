import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import joblib
import os

def generate_dummy_data(num_records=5000):
    np.random.seed(42)
    
    # Generate features
    amounts = np.random.exponential(scale=5000, size=num_records)
    amounts = np.round(amounts, 2)
    
    locations = np.random.choice(
        ['Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai', 'Pune', 'Hyderabad', 'Unknown', 'Russia', 'Nigeria'], 
        size=num_records, 
        p=[0.15, 0.15, 0.15, 0.1, 0.1, 0.1, 0.1, 0.05, 0.05, 0.05]
    )
    
    devices = np.random.choice(['Android', 'iOS', 'Windows', 'Mac', 'Unknown'], size=num_records)
    
    failed_logins = np.random.poisson(lam=0.5, size=num_records)
    
    # Simple logic to simulate fraud
    # High amount, weird locations, or multiple failed logins increase fraud chance
    fraud_prob = np.zeros(num_records)
    
    for i in range(num_records):
        prob = 0.01 # Base probability
        
        if amounts[i] > 20000:
            prob += 0.2
        if amounts[i] > 50000:
            prob += 0.4
            
        if locations[i] in ['Unknown', 'Russia', 'Nigeria']:
            prob += 0.3
            
        if devices[i] == 'Unknown':
            prob += 0.1
            
        if failed_logins[i] > 2:
            prob += 0.2
            
        fraud_prob[i] = min(prob, 0.95)
        
    is_fraud = np.random.binomial(1, fraud_prob)
    
    df = pd.DataFrame({
        'amount': amounts,
        'location': locations,
        'device': devices,
        'failed_logins': failed_logins,
        'is_fraud': is_fraud
    })
    
    return df

def train_and_save_model():
    print("Generating dummy dataset...")
    df = generate_dummy_data()
    
    # Ensure dataset directory exists
    os.makedirs('../dataset', exist_ok=True)
    dataset_path = '../dataset/fraud.csv'
    df.to_csv(dataset_path, index=False)
    print(f"Dataset saved to {dataset_path}")
    
    print("Training model...")
    # Preprocessing
    le_loc = LabelEncoder()
    le_dev = LabelEncoder()
    
    df['location_enc'] = le_loc.fit_transform(df['location'])
    df['device_enc'] = le_dev.fit_transform(df['device'])
    
    X = df[['amount', 'location_enc', 'device_enc', 'failed_logins']]
    y = df['is_fraud']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    from sklearn.metrics import precision_score, recall_score, f1_score
    y_pred = model.predict(X_test)
    accuracy = model.score(X_test, y_test)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    feature_importances = model.feature_importances_.tolist()
    
    print(f"Model trained. Test Accuracy: {accuracy:.4f}")
    
    # Save the model and label encoders
    model_data = {
        'model': model,
        'le_loc': le_loc,
        'le_dev': le_dev,
        'metrics': {
            'accuracy': accuracy,
            'precision': precision,
            'recall': recall,
            'f1': f1,
            'feature_importances': feature_importances,
            'feature_names': ['Amount', 'Location Risk', 'Device Type', 'Failed Logins']
        }
    }
    
    model_path = 'fraud_model.pkl'
    joblib.dump(model_data, model_path)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    train_and_save_model()
