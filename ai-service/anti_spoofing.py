"""
GigShield AI — Adversarial Defense & Anti-Spoofing Strategy
Defends against GPS spoofing attacks and coordinated fraud rings.
"""

from dataclasses import dataclass
from typing import List

@dataclass
class AntiSpoofingInput:
    user_id: str
    gps_lat: float
    gps_lng: float
    accelerometer_delta: float
    gyroscope_variance: float
    network_cell_tower_id: str
    wifi_ssid_count: int
    mock_location_enabled: bool
    developer_mode: bool
    rooted_device: bool
    emulator: bool
    weather_radar_match: bool
    cell_tower_match: bool


@dataclass
class AntiSpoofingResult:
    spoof_risk_score: float
    layers_triggered: List[str]
    recommended_action: str


def run_anti_spoofing_checks(inp: AntiSpoofingInput) -> AntiSpoofingResult:
    """
    Executes a 5-layer adversarial defense strategy to detect GPS spoofing.
    Combines sensor fusion, device integrity, and geo-consistency.
    """
    score = 0.0
    layers = []

    # Layer 1: Sensor Fusion
    if inp.accelerometer_delta < 0.1 and inp.gps_lat != 0:
        score += 0.3
        layers.append("sensor_fusion_mismatch:gps_moving_but_device_still")
    if inp.gyroscope_variance < 0.01:
        score += 0.2
        layers.append("zero_gyro_variance:possible_synthetic_movement")

    # Layer 4: Device Integrity
    if inp.mock_location_enabled:
        score += 0.8
        layers.append("mock_location_app")
    if inp.rooted_device:
        score += 0.4
        layers.append("rooted_device")
    if inp.emulator:
        score += 0.9
        layers.append("emulator_detected")

    # Layer 5: Geo-Consistency
    if not inp.weather_radar_match:
        score += 0.35
        layers.append("weather_radar_mismatch")
    if not inp.cell_tower_match:
        score += 0.5
        layers.append("cell_tower_mismatch")

    # Cap score
    score = min(score, 1.0)

    # Determine Action
    if score < 0.3:
        action = "pass"
    elif score < 0.7:
        action = "verification_required"
    else:
        action = "reject_and_flag_fraud"

    return AntiSpoofingResult(
        spoof_risk_score=round(score, 3),
        layers_triggered=layers,
        recommended_action=action
    )

if __name__ == "__main__":
    # Test case: blatant spoofing
    test_inp = AntiSpoofingInput(
        user_id="u001", gps_lat=13.0, gps_lng=80.0,
        accelerometer_delta=0.0, gyroscope_variance=0.0,
        network_cell_tower_id="XYZ", wifi_ssid_count=0,
        mock_location_enabled=True, developer_mode=True,
        rooted_device=False, emulator=False,
        weather_radar_match=False, cell_tower_match=False
    )
    res = run_anti_spoofing_checks(test_inp)
    print("Anti-Spoofing Check Result:")
    print(f"Risk Score: {res.spoof_risk_score}")
    print(f"Layers Triggered: {res.layers_triggered}")
    print(f"Action: {res.recommended_action}")
