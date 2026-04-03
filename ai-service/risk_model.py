"""
GigShield AI — Risk Assessment Model
Simulates a Scikit-learn Random Forest risk scorer for gig worker insurance.

Inputs: weather, flood zone, AQI, traffic, historical disruptions
Output: risk_score (0-1), premium_tier, weekly_premium (INR)
"""

import json
import math
import random
from dataclasses import dataclass, asdict
from typing import List, Optional


# ---------------------------------------------------------------------------
# Data Classes
# ---------------------------------------------------------------------------
@dataclass
class RiskInput:
    area: str
    rainfall_mm: float = 0.0       # 24h rainfall in mm
    aqi: float = 100.0             # Air Quality Index
    traffic_pct: float = 30.0      # Traffic congestion 0-100%
    temperature_c: float = 30.0    # Celsius
    flood_zone: bool = False        # Is this area a known flood zone?
    historical_disruptions: int = 5 # Past 12-month disruption count
    humidity_pct: float = 60.0     # Relative humidity %


@dataclass
class RiskOutput:
    area: str
    risk_score: float           # 0.0 (safe) to 1.0 (critical)
    risk_level: str             # low | medium | high | critical
    premium_tier: str           # low | medium | high
    weekly_premium_inr: int
    coverage_inr: int
    feature_importances: dict
    explanation: str


# ---------------------------------------------------------------------------
# Feature Engineering
# ---------------------------------------------------------------------------
def engineer_features(inp: RiskInput) -> dict:
    """Transforms raw inputs into normalised ML features (0-1 range)."""
    # Rainfall: dangerous above 40mm, critical above 100mm
    rain_norm = min(inp.rainfall_mm / 100.0, 1.0)

    # AQI: good <50, unhealthy >150, hazardous >300
    aqi_norm = min(inp.aqi / 400.0, 1.0)

    # Traffic congestion already 0-100%
    traffic_norm = inp.traffic_pct / 100.0

    # Temperature: comfort zone 18-35°C; risk kicks in above 40°C
    temp_risk = max(0.0, (inp.temperature_c - 35.0) / 15.0)
    temp_norm = min(temp_risk, 1.0)

    # Flood zone multiplier
    flood_factor = 1.0 if inp.flood_zone else 0.0

    # Historical disruption frequency: normalise over 52 weeks
    hist_norm = min(inp.historical_disruptions / 52.0, 1.0)

    # Humidity compound factor (high humidity + rain = worse)
    humidity_compound = (inp.humidity_pct / 100.0) * rain_norm

    return {
        "rain_norm": rain_norm,
        "aqi_norm": aqi_norm,
        "traffic_norm": traffic_norm,
        "temp_norm": temp_norm,
        "flood_factor": flood_factor,
        "hist_norm": hist_norm,
        "humidity_compound": humidity_compound,
    }


# ---------------------------------------------------------------------------
# Simulated Random Forest Scoring
# (Mimics sklearn RandomForestClassifier.predict_proba behaviour)
# ---------------------------------------------------------------------------

# Learned feature weights (simulating fitted RF coefficients)
FEATURE_WEIGHTS = {
    "rain_norm": 0.30,
    "aqi_norm": 0.15,
    "traffic_norm": 0.12,
    "temp_norm": 0.08,
    "flood_factor": 0.20,
    "hist_norm": 0.10,
    "humidity_compound": 0.05,
}

# Simulated 10-tree ensemble (each tree adds slight variance)
N_TREES = 10


def single_tree_predict(features: dict, tree_seed: int) -> float:
    """Simulate one decision tree path with minor random variation."""
    rng = random.Random(tree_seed)
    score = 0.0
    for feat, weight in FEATURE_WEIGHTS.items():
        noise = rng.uniform(-0.02, 0.02)
        score += (features[feat] + noise) * weight
    return min(max(score, 0.0), 1.0)


def predict_risk(inp: RiskInput) -> RiskOutput:
    features = engineer_features(inp)

    # Ensemble average (simulates RandomForest.predict_proba)
    tree_scores = [single_tree_predict(features, seed) for seed in range(N_TREES)]
    raw_score = sum(tree_scores) / N_TREES

    # Sigmoid smoothing to get calibrated probability
    risk_score = 1 / (1 + math.exp(-10 * (raw_score - 0.5)))
    risk_score = round(risk_score, 4)

    # Premium tier mapping
    if risk_score < 0.35:
        risk_level = "low"
        premium_tier = "low"
        weekly_premium = 20
        coverage = 5000
        explanation = f"{inp.area} shows low environmental risk. Stable weather, low flood history."
    elif risk_score < 0.65:
        risk_level = "medium"
        premium_tier = "medium"
        weekly_premium = 35
        coverage = 7500
        explanation = f"{inp.area} has moderate disruption risk. Some weather variability noted."
    elif risk_score < 0.85:
        risk_level = "high"
        premium_tier = "high"
        weekly_premium = 50
        coverage = 10000
        explanation = f"{inp.area} is high-risk. Frequent rains, possible flooding, elevated AQI."
    else:
        risk_level = "critical"
        premium_tier = "high"
        weekly_premium = 50
        coverage = 10000
        explanation = f"{inp.area} is in CRITICAL risk territory. Active disruption expected."

    return RiskOutput(
        area=inp.area,
        risk_score=risk_score,
        risk_level=risk_level,
        premium_tier=premium_tier,
        weekly_premium_inr=weekly_premium,
        coverage_inr=coverage,
        feature_importances=FEATURE_WEIGHTS,
        explanation=explanation,
    )


# ---------------------------------------------------------------------------
# CLI Demo
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    test_cases = [
        RiskInput(area="Velachery",   rainfall_mm=58, aqi=180, traffic_pct=85, temperature_c=34, flood_zone=True,  historical_disruptions=42, humidity_pct=88),
        RiskInput(area="T Nagar",      rainfall_mm=22, aqi=120, traffic_pct=60, temperature_c=32, flood_zone=False, historical_disruptions=18, humidity_pct=70),
        RiskInput(area="Anna Nagar",   rainfall_mm=5,  aqi=70,  traffic_pct=30, temperature_c=30, flood_zone=False, historical_disruptions=6,  humidity_pct=55),
        RiskInput(area="Adyar",        rainfall_mm=45, aqi=160, traffic_pct=75, temperature_c=35, flood_zone=True,  historical_disruptions=38, humidity_pct=82),
        RiskInput(area="Sholinganallur",rainfall_mm=8, aqi=90,  traffic_pct=25, temperature_c=31, flood_zone=False, historical_disruptions=8,  humidity_pct=60),
    ]

    print("\n" + "="*70)
    print("  GigShield AI — Risk Assessment Model (Simulated Random Forest)")
    print("="*70)
    for tc in test_cases:
        result = predict_risk(tc)
        print(f"\nArea        : {result.area}")
        print(f"Risk Score  : {result.risk_score:.4f}  → {result.risk_level.upper()}")
        print(f"Premium     : ₹{result.weekly_premium_inr}/week")
        print(f"Coverage    : ₹{result.coverage_inr}")
        print(f"Explanation : {result.explanation}")
    print("\n" + "="*70 + "\n")
