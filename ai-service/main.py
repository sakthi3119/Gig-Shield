from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import json

# Import the existing simulation logic
from fraud_detector import detect_fraud, ClaimFeatures
from risk_model import predict_risk, RiskInput
from claim_trigger import trigger_claim, EnvironmentalReading, WorkerPolicy

app = FastAPI(title="GigShield AI Service", version="1.0.0")

# --- Pydantic Models for API ---

class FraudDetectionRequest(BaseModel):
    user_id: str
    claim_id: str
    area: str
    worker_home_area: str
    gps_lat: float
    gps_lng: float
    timestamp: str
    claim_type: str
    disruption_type: str
    rainfall_mm: float = 0.0
    aqi: float = 100.0
    traffic_pct: float = 30.0
    accelerometer_delta: float = 0.5
    gyroscope_variance: float = 0.1
    device_speed_kmh: float = 0.0
    mock_location_enabled: bool = False
    developer_mode: bool = False
    rooted_device: bool = False
    emulator: bool = False
    claims_last_7_days: int = 0
    claims_last_30_days: int = 0
    nearby_claims_count: int = 0

class RiskAssessmentRequest(BaseModel):
    area: str
    rainfall_mm: float = 0.0
    aqi: float = 100.0
    traffic_pct: float = 30.0
    temperature_c: float = 30.0
    flood_zone: bool = False
    historical_disruptions: int = 5
    humidity_pct: float = 60.0

class TriggerEvaluationRequest(BaseModel):
    reading: EnvironmentalReading
    policy: WorkerPolicy

# --- Endpoints ---

@app.get("/health")
def health_check():
    return {"status": "online", "service": "GigShield AI"}

@app.post("/detect-fraud")
def api_detect_fraud(req: FraudDetectionRequest):
    # Convert Pydantic to internal dataclass
    cf = ClaimFeatures(**req.model_dump())
    result = detect_fraud(cf)
    return result

@app.post("/predict-risk")
def api_predict_risk(req: RiskAssessmentRequest):
    # Convert Pydantic to internal dataclass
    ri = RiskInput(**req.model_dump())
    result = predict_risk(ri)
    return result

@app.post("/evaluate-trigger")
def api_evaluate_trigger(reading: dict, policy: dict):
    # Manually reconstruct as trigger_claim expects specific objects
    env_reading = EnvironmentalReading(**reading)
    worker_policy = WorkerPolicy(**policy)
    result = trigger_claim(env_reading, worker_policy)
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
