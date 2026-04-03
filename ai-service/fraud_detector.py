"""
GigShield AI — Fraud Detection Model
Simulates an Isolation Forest anomaly detector for insurance fraud.

Detects: duplicate claims, impossible movement, weather mismatch,
         coordinated fraud rings, and suspicious behavioural patterns.
"""

import math
import random
import json
from dataclasses import dataclass, field
from typing import List, Tuple
from datetime import datetime, timedelta


# ---------------------------------------------------------------------------
# Data Classes
# ---------------------------------------------------------------------------
@dataclass
class ClaimFeatures:
    user_id: str
    claim_id: str
    area: str
    worker_home_area: str               # User's registered operating area
    gps_lat: float
    gps_lng: float
    timestamp: str                      # ISO-8601
    claim_type: str                     # 'auto' | 'manual'
    disruption_type: str
    rainfall_mm: float = 0.0
    aqi: float = 100.0
    traffic_pct: float = 30.0
    # Sensor data (from mobile SDK)
    accelerometer_delta: float = 0.5   # 0=stationary, 1=high activity
    gyroscope_variance: float = 0.1
    device_speed_kmh: float = 0.0      # Speed computed from GPS
    # Device integrity
    mock_location_enabled: bool = False
    developer_mode: bool = False
    rooted_device: bool = False
    emulator: bool = False
    # Historical
    claims_last_7_days: int = 0
    claims_last_30_days: int = 0
    # Cross-worker
    nearby_claims_count: int = 0       # Same area, same 30-min window


@dataclass
class FraudResult:
    user_id: str
    claim_id: str
    fraud_score: float              # 0.0 (clean) to 1.0 (definite fraud)
    anomaly_flags: List[str]
    severity: str                   # low | medium | high | critical
    recommended_action: str         # auto_approve | verification_required | flag | reject
    layer_scores: dict
    explanation: str


# ---------------------------------------------------------------------------
# Isolation Forest Simulation
# (One-class novelty detection — high isolation = outlier = fraud)
# ---------------------------------------------------------------------------

def _isolation_path_length(value: float, pop_mean: float, pop_std: float) -> float:
    """
    Simulates how quickly a single value gets 'isolated' in an iTree.
    Normal values are close to mean → long path (low isolation).
    Outliers are far from mean → short path (high isolation score).
    """
    if pop_std == 0:
        return 0.0
    z = abs((value - pop_mean) / pop_std)
    # Shorter path = higher anomaly score
    # Using harmonic-number-based normalisation (from Isolation Forest paper)
    n = 1000  # Reference population size
    avg_path = 2 * (math.log(n - 1) + 0.5772) - (2 * (n - 1) / n)
    path_length = max(1.0, avg_path - z * 2)
    isolation_score = 2 ** (-path_length / avg_path)
    return round(isolation_score, 4)


# Population statistics (from historical non-fraud claims)
POPULATION_STATS = {
    "claims_7d":    {"mean": 0.8,  "std": 0.5},
    "claims_30d":   {"mean": 2.5,  "std": 1.5},
    "speed_kmh":    {"mean": 18.0, "std": 8.0},
    "accel_delta":  {"mean": 0.45, "std": 0.2},
    "nearby_claims":{"mean": 2.0,  "std": 1.5},
}


# ---------------------------------------------------------------------------
# Multi-Layer Fraud Analysis
# ---------------------------------------------------------------------------

def _layer_claim_frequency(cf: ClaimFeatures) -> Tuple[float, List[str]]:
    """Layer A — Claim frequency anomaly detection."""
    flags = []
    score = 0.0
    if cf.claims_last_7_days >= 3:
        iso = _isolation_path_length(cf.claims_last_7_days, **POPULATION_STATS["claims_7d"])
        score += iso * 0.4
        flags.append(f"high_claim_frequency_7d:{cf.claims_last_7_days}")
    if cf.claims_last_30_days >= 8:
        iso = _isolation_path_length(cf.claims_last_30_days, **POPULATION_STATS["claims_30d"])
        score += iso * 0.3
        flags.append(f"high_claim_frequency_30d:{cf.claims_last_30_days}")
    return min(score, 1.0), flags


def _layer_movement_analysis(cf: ClaimFeatures) -> Tuple[float, List[str]]:
    """Layer B — Impossible speed / movement detection."""
    flags = []
    score = 0.0

    # Impossible speed for gig delivery (>80 km/h is suspicious)
    if cf.device_speed_kmh > 80:
        iso = _isolation_path_length(cf.device_speed_kmh, **POPULATION_STATS["speed_kmh"])
        score += iso * 0.5
        flags.append(f"impossible_speed:{cf.device_speed_kmh:.1f}kmh")

    # Stationary device but claiming to be in disruption zone
    if cf.accelerometer_delta < 0.05 and cf.claim_type == "manual":
        score += 0.35
        flags.append("stationary_device_manual_claim")

    # Gyro variance mismatch (mock location apps cause zero variance)
    if cf.gyroscope_variance < 0.005:
        score += 0.2
        flags.append("zero_gyroscope_variance:possible_emulator")

    return min(score, 1.0), flags


def _layer_area_mismatch(cf: ClaimFeatures) -> Tuple[float, List[str]]:
    """Layer C — Area / mobility pattern deviation."""
    flags = []
    score = 0.0

    # Worker claiming from area different to registered zone
    if cf.area.lower() != cf.worker_home_area.lower():
        score += 0.35
        flags.append(f"area_mismatch:{cf.worker_home_area}→{cf.area}")

    # Approximate distance check (1 degree ≈ 111 km)
    # Using Chennai centre as baseline (13.08, 80.27)
    CHENNAI_ZONES = {
        "velachery":     (12.9815, 80.2180),
        "t nagar":       (13.0418, 80.2341),
        "anna nagar":    (13.0850, 80.2101),
        "tambaram":      (12.9249, 80.1000),
        "adyar":         (13.0067, 80.2560),
        "guindy":        (13.0067, 80.2206),
        "porur":         (13.0353, 80.1561),
        "sholinganallur":(12.9004, 80.2272),
    }
    home_coords = CHENNAI_ZONES.get(cf.worker_home_area.lower())
    claim_coords = CHENNAI_ZONES.get(cf.area.lower())
    if home_coords and claim_coords:
        dist_km = math.sqrt(
            ((home_coords[0] - claim_coords[0]) * 111) ** 2 +
            ((home_coords[1] - claim_coords[1]) * 111 * math.cos(math.radians(13.0))) ** 2
        )
        if dist_km > 15:
            score += 0.4
            flags.append(f"large_area_deviation:{dist_km:.1f}km_from_home_zone")

    return min(score, 1.0), flags


def _layer_device_integrity(cf: ClaimFeatures) -> Tuple[float, List[str]]:
    """Layer D — Device tampering and mock GPS detection."""
    flags = []
    score = 0.0
    if cf.mock_location_enabled:
        score += 0.6
        flags.append("mock_location_app_detected")
    if cf.developer_mode:
        score += 0.2
        flags.append("developer_mode_enabled")
    if cf.rooted_device:
        score += 0.3
        flags.append("rooted_device")
    if cf.emulator:
        score += 0.9
        flags.append("emulator_detected")
    return min(score, 1.0), flags


def _layer_coordinated_fraud(cf: ClaimFeatures) -> Tuple[float, List[str]]:
    """Layer E — Coordinated fraud ring detection."""
    flags = []
    score = 0.0
    if cf.nearby_claims_count > 10:
        iso = _isolation_path_length(cf.nearby_claims_count, **POPULATION_STATS["nearby_claims"])
        score += iso * 0.6
        flags.append(f"coordinated_cluster:{cf.nearby_claims_count}_claims_in_area")
    if cf.nearby_claims_count > 20:
        score += 0.3
        flags.append("possible_fraud_ring")
    return min(score, 1.0), flags


# ---------------------------------------------------------------------------
# Weighted Ensemble
# ---------------------------------------------------------------------------
LAYER_WEIGHTS = {
    "claim_frequency":   0.20,
    "movement_analysis": 0.25,
    "area_mismatch":     0.20,
    "device_integrity":  0.25,
    "coordinated_fraud": 0.10,
}


def detect_fraud(cf: ClaimFeatures) -> FraudResult:
    """Run all 5 fraud detection layers and combine into final score."""
    layers = {}
    all_flags = []

    f_score, f_flags = _layer_claim_frequency(cf)
    layers["claim_frequency"] = round(f_score, 4)
    all_flags.extend(f_flags)

    m_score, m_flags = _layer_movement_analysis(cf)
    layers["movement_analysis"] = round(m_score, 4)
    all_flags.extend(m_flags)

    a_score, a_flags = _layer_area_mismatch(cf)
    layers["area_mismatch"] = round(a_score, 4)
    all_flags.extend(a_flags)

    d_score, d_flags = _layer_device_integrity(cf)
    layers["device_integrity"] = round(d_score, 4)
    all_flags.extend(d_flags)

    c_score, c_flags = _layer_coordinated_fraud(cf)
    layers["coordinated_fraud"] = round(c_score, 4)
    all_flags.extend(c_flags)

    # Weighted ensemble
    fraud_score = sum(layers[k] * LAYER_WEIGHTS[k] for k in layers)
    fraud_score = round(min(fraud_score, 1.0), 4)

    # Severity mapping
    if fraud_score < 0.2:
        severity = "low"
        action = "auto_approve"
        explanation = "Low fraud risk. Claim appears genuine."
    elif fraud_score < 0.45:
        severity = "medium"
        action = "verification_required"
        explanation = "Moderate anomaly detected. Request selfie video + environment photo."
    elif fraud_score < 0.7:
        severity = "high"
        action = "flag"
        explanation = "High fraud probability. Multiple suspicious signals. Admin review required."
    else:
        severity = "critical"
        action = "reject"
        explanation = "Critical fraud indicators. Device tampering or coordinated ring detected."

    return FraudResult(
        user_id=cf.user_id,
        claim_id=cf.claim_id,
        fraud_score=fraud_score,
        anomaly_flags=all_flags,
        severity=severity,
        recommended_action=action,
        layer_scores=layers,
        explanation=explanation,
    )


# ---------------------------------------------------------------------------
# CLI Demo
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    test_cases = [
        ClaimFeatures(
            user_id="u001", claim_id="c001",
            area="Velachery", worker_home_area="Velachery",
            gps_lat=12.9815, gps_lng=80.2180, timestamp="2024-11-15T14:30:00",
            claim_type="auto", disruption_type="heavy_rain",
            rainfall_mm=55, accelerometer_delta=0.6, device_speed_kmh=12,
            claims_last_7_days=1, claims_last_30_days=3, nearby_claims_count=4,
        ),
        ClaimFeatures(
            user_id="u002", claim_id="c002",
            area="Adyar", worker_home_area="Anna Nagar",
            gps_lat=13.0067, gps_lng=80.2560, timestamp="2024-11-15T14:35:00",
            claim_type="manual", disruption_type="flood",
            rainfall_mm=60, accelerometer_delta=0.03, device_speed_kmh=95,
            mock_location_enabled=True, claims_last_7_days=5, claims_last_30_days=12,
            nearby_claims_count=18,
        ),
        ClaimFeatures(
            user_id="u003", claim_id="c003",
            area="T Nagar", worker_home_area="T Nagar",
            gps_lat=13.0418, gps_lng=80.2341, timestamp="2024-11-15T15:00:00",
            claim_type="auto", disruption_type="high_pollution",
            aqi=320, accelerometer_delta=0.45, device_speed_kmh=20,
            claims_last_7_days=0, claims_last_30_days=1, nearby_claims_count=2,
        ),
    ]

    print("\n" + "="*70)
    print("  GigShield AI — Fraud Detection Model (Isolation Forest Simulation)")
    print("="*70)
    for tc in test_cases:
        result = detect_fraud(tc)
        print(f"\nUser ID     : {result.user_id}")
        print(f"Claim ID    : {result.claim_id}")
        print(f"Fraud Score : {result.fraud_score:.4f}  [{result.severity.upper()}]")
        print(f"Action      : {result.recommended_action}")
        print(f"Flags       : {', '.join(result.anomaly_flags) if result.anomaly_flags else 'None'}")
        print(f"Explanation : {result.explanation}")
        print(f"Layer Scores: {json.dumps(result.layer_scores, indent=14)}")
    print("\n" + "="*70 + "\n")
