"""
GigShield AI — Parametric Claim Trigger Engine
Evaluates real-time environmental data against parametric thresholds
and decides whether to auto-trigger a claim and the payout amount.
"""

import json
from dataclasses import dataclass, field
from typing import List, Optional
from datetime import datetime


# ---------------------------------------------------------------------------
# Thresholds & Payout Table
# ---------------------------------------------------------------------------
THRESHOLDS = {
    "heavy_rain":    {"param": "rainfall_mm",  "operator": ">=", "value": 40,  "base_payout": 500},
    "severe_flood":  {"param": "rainfall_mm",  "operator": ">=", "value": 80,  "base_payout": 1000},
    "high_pollution":{"param": "aqi",          "operator": ">=", "value": 300, "base_payout": 250},
    "extreme_heat":  {"param": "temperature_c","operator": ">=", "value": 42,  "base_payout": 300},
    "traffic_jam":   {"param": "traffic_pct",  "operator": ">=", "value": 80,  "base_payout": 200},
    "curfew":        {"param": "curfew",       "operator": "==", "value": True, "base_payout": 750},
}

# Coverage multipliers by premium tier
TIER_MULTIPLIERS = {"low": 0.8, "medium": 1.0, "high": 1.2}

# Maximum payout per event (coverage cap)
COVERAGE_CAPS = {"low": 5000, "medium": 7500, "high": 10000}


# ---------------------------------------------------------------------------
# Data Classes
# ---------------------------------------------------------------------------
@dataclass
class EnvironmentalReading:
    area: str
    timestamp: str = ""
    rainfall_mm: float = 0.0
    aqi: float = 100.0
    traffic_pct: float = 30.0
    temperature_c: float = 30.0
    curfew: bool = False
    wind_speed_kmh: float = 10.0
    visibility_km: float = 10.0
    # Source metadata
    source: str = "simulated"          # openweather | aqicn | tomtom | simulated
    confidence: float = 0.95           # Data confidence 0-1


@dataclass
class WorkerPolicy:
    user_id: str
    area: str
    premium_tier: str = "medium"        # low | medium | high
    coverage_amount: int = 7500
    active: bool = True
    claims_today: int = 0               # Daily claim limit
    max_claims_per_day: int = 1


@dataclass
class TriggerDecision:
    should_trigger: bool
    triggered_events: List[str]          # List of threshold names breached
    total_payout: int
    payout_breakdown: List[dict]
    confidence: float
    trigger_evidence: dict
    message: str
    requires_ai_validation: bool = False


# ---------------------------------------------------------------------------
# Evaluation Engine
# ---------------------------------------------------------------------------
def _evaluate_threshold(reading: EnvironmentalReading, event_name: str, config: dict) -> Optional[dict]:
    """Check if a single parametric threshold is breached."""
    param = config["param"]
    op = config["operator"]
    threshold = config["value"]

    actual = getattr(reading, param, None)
    if actual is None:
        return None

    breached = False
    if op == ">=":
        breached = actual >= threshold
    elif op == ">":
        breached = actual > threshold
    elif op == "==":
        breached = actual == threshold
    elif op == "<=":
        breached = actual <= threshold

    if breached:
        return {
            "event": event_name,
            "param": param,
            "threshold": threshold,
            "actual": actual,
            "base_payout": config["base_payout"],
        }
    return None


def trigger_claim(reading: EnvironmentalReading, policy: WorkerPolicy) -> TriggerDecision:
    """
    Main trigger engine — evaluates all parametric conditions
    and returns a trigger decision with payout calculation.
    """
    if not policy.active:
        return TriggerDecision(
            should_trigger=False,
            triggered_events=[],
            total_payout=0,
            payout_breakdown=[],
            confidence=1.0,
            trigger_evidence={},
            message="Policy is inactive.",
        )

    if policy.claims_today >= policy.max_claims_per_day:
        return TriggerDecision(
            should_trigger=False,
            triggered_events=[],
            total_payout=0,
            payout_breakdown=[],
            confidence=1.0,
            trigger_evidence={},
            message="Daily claim limit reached. No further auto-triggers today.",
        )

    # Evaluate all thresholds
    triggered_events = []
    payout_breakdown = []

    for event_name, config in THRESHOLDS.items():
        result = _evaluate_threshold(reading, event_name, config)
        if result:
            triggered_events.append(event_name)
            # Apply tier multiplier
            multiplier = TIER_MULTIPLIERS.get(policy.premium_tier, 1.0)
            adjusted_payout = int(result["base_payout"] * multiplier)
            payout_breakdown.append({**result, "adjusted_payout": adjusted_payout})

    if not triggered_events:
        return TriggerDecision(
            should_trigger=False,
            triggered_events=[],
            total_payout=0,
            payout_breakdown=[],
            confidence=reading.confidence,
            trigger_evidence={"rainfall_mm": reading.rainfall_mm, "aqi": reading.aqi,
                              "traffic_pct": reading.traffic_pct, "temp": reading.temperature_c},
            message=(
                f"No parametric threshold breached in {reading.area}. "
                f"Rain: {reading.rainfall_mm}mm | AQI: {reading.aqi} | Traffic: {reading.traffic_pct}%"
            ),
        )

    # Sum payouts and cap at coverage
    raw_total = sum(p["adjusted_payout"] for p in payout_breakdown)
    cap = COVERAGE_CAPS.get(policy.premium_tier, 7500)
    total_payout = min(raw_total, cap)

    # Confidence score — penalise low-confidence external data
    confidence = reading.confidence * (1 - 0.05 * max(0, len(triggered_events) - 1))

    # Flag for AI validation if multiple events or low confidence
    requires_validation = len(triggered_events) > 2 or reading.confidence < 0.8

    event_labels = ", ".join(e.replace("_", " ").title() for e in triggered_events)
    return TriggerDecision(
        should_trigger=True,
        triggered_events=triggered_events,
        total_payout=total_payout,
        payout_breakdown=payout_breakdown,
        confidence=round(confidence, 3),
        trigger_evidence={"rainfall_mm": reading.rainfall_mm, "aqi": reading.aqi,
                          "traffic_pct": reading.traffic_pct, "curfew": reading.curfew},
        message=(
            f"⚡ Claim triggered for {reading.area}! Events: {event_labels}. "
            f"Payout: ₹{total_payout} (capped at ₹{cap} coverage)."
        ),
        requires_ai_validation=requires_validation,
    )


# ---------------------------------------------------------------------------
# CLI Demo
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    scenarios = [
        (
            EnvironmentalReading(area="Velachery", rainfall_mm=58, aqi=180, traffic_pct=85,
                                 temperature_c=34, timestamp="2024-11-15T14:30:00", confidence=0.97),
            WorkerPolicy(user_id="u001", area="Velachery", premium_tier="high", coverage_amount=10000),
        ),
        (
            EnvironmentalReading(area="T Nagar", rainfall_mm=22, aqi=120, traffic_pct=60,
                                 temperature_c=32, timestamp="2024-11-15T14:30:00", confidence=0.90),
            WorkerPolicy(user_id="u002", area="T Nagar", premium_tier="medium", coverage_amount=7500),
        ),
        (
            EnvironmentalReading(area="Anna Nagar", rainfall_mm=90, aqi=320, traffic_pct=25,
                                 temperature_c=44, curfew=True, confidence=0.85),
            WorkerPolicy(user_id="u003", area="Anna Nagar", premium_tier="low", coverage_amount=5000),
        ),
        (
            EnvironmentalReading(area="Adyar", rainfall_mm=5, aqi=80, traffic_pct=20,
                                 temperature_c=30, confidence=0.99),
            WorkerPolicy(user_id="u004", area="Adyar", premium_tier="high"),
        ),
    ]

    print("\n" + "="*70)
    print("  GigShield AI — Parametric Claim Trigger Engine")
    print("="*70)
    for reading, policy in scenarios:
        decision = trigger_claim(reading, policy)
        status = "✅ TRIGGERED" if decision.should_trigger else "⏸  NO TRIGGER"
        print(f"\n{status}  |  {reading.area}  |  User: {policy.user_id}")
        print(f"  Events    : {decision.triggered_events or 'None'}")
        print(f"  Payout    : ₹{decision.total_payout}")
        print(f"  Confidence: {decision.confidence}")
        print(f"  AI Validate: {decision.requires_ai_validation}")
        print(f"  Message   : {decision.message}")
    print("\n" + "="*70 + "\n")
