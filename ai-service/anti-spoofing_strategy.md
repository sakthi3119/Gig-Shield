# GigShield AI: Anti-Spoofing & Adversarial Defense Strategy

GigShield AI employs a **Multi-Layer Verification System** to protect against GPS spoofing, coordinated fraud rings, and device-level tampering. This strategy ensures that parametric insurance payouts are only triggered for genuine workers facing real-world disruptions.

## The Problem
Coordinated fraud groups often use "Mock Location" apps or emulators to simulate being in a high-risk flood or rain zone while remaining safely at home. Traditional GPS-only verification is easily bypassed.

## The 5-Layer Defense Architecture

### Layer 1: Sensor Fusion Verification (Real-time)
*   **Logic**: Instead of trusting GPS in isolation, we correlate it with physical movement.
*   **Mechanism**: The mobile SDK monitors the **Accelerometer** and **Gyroscope**. If the GPS coordinates show travel (e.g., moving 5km across Velachery) but the accelerometer shows zero physical movement, the claim is instantly flagged for "Synthetic Movement."
*   **Signatures**: Detects "Perfectly Linear" GPS paths which are common in spoofing apps but impossible in real-world traffic.

### Layer 2: Mobility Pattern AI (Behavioral)
*   **Logic**: Analysis of historical worker behavior.
*   **Mechanism**: The AI models a worker's "Typical Operating Envelope." 
*   **Anomalies**: If a worker who consistently operates in *Anna Nagar* suddenly appears in a *Velachery* flood zone exactly when a disruption starts, the "Mobility Deviation" score increases.

### Layer 3: Cross-Worker Pattern Detection (Network)
*   **Logic**: Detects coordinated fraud rings.
*   **Mechanism**: The Claims Engine clusters claims in real-time. If 20+ claims originate from the exact same GPS coordinate or show the "Same Spoofing Signature" (e.g., identical device IDs or network fingerprints), the system flags a possible "Coordinated Fraud Ring."

### Layer 4: Device Integrity Checks (Hardened)
*   **Logic**: Detects the environment of the attack.
*   **Mechanism**:
    *   **Mock Location Detection**: Identifies if a "Mock Location" provider is active at the OS level.
    *   **Root/Jailbreak Detection**: Detects compromised OS environments.
    *   **Emulator Flags**: Identifies virtualized environments (Genymotion, BlueStacks) which lack real sensor data.
    *   **Developer Mode**: High-risk flag if enabled during claim submission.

### Layer 5: Geo-Consistency Check (External)
*   **Logic**: Verifies GPS against secondary location sources.
*   **Mechanism**:
    *   **Weather Radar vs. GPS**: Does the Weather API's radar data for those coordinates actually show heavy rain?
    *   **Cell Tower/WiFi Fingerprinting**: Correlates GPS with the reported Cell Tower ID and nearby WiFi SSIDs. If the GPS says "High-Risk Zone A" but the Cell Tower ID is for "Low-Risk Zone B," the claim is rejected.

---

## Fair UX: The "Trust but Verify" Model
We recognize that GPS can be flaky in storms. When a claim is flagged:
1.  **Status**: The claim is moved to `verification_required` instead of immediate rejection.
2.  **Challenge**: The worker receives a notification: "Additional verification needed. Please take a quick environment photo."
3.  **AI Validation**: Image metadata (Exif) and AI visual analysis verify that the photo matches the reported disruption (e.g., checking for rain/water in the image).
4.  **Payout**: Once verified, the claim is approved instantly.
