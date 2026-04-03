# GigShield AI 🛡️
**AI-Powered Parametric Income Protection for Gig Delivery Workers**

GigShield AI is a next-generation insurance prototype designed to protect the earnings of gig workers (Swiggy, Zomato, etc.) from external disruptions. Using real-time parametric triggers and multi-layer AI fraud detection, it provides automated, instant payouts when workers are unable to earn due to weather, traffic, or government curfews.

---

## 🚀 Core Features

### 1. Parametric Claim Trigger Engine
*   **Automatic Payouts**: Claims are triggered by external sensor data (Rainfall > 40mm, AQI > 300, Traffic > 80%).
*   **No Paperwork**: No manual filing required for major disruptions. AI validates the event and credits the wallet instantly.

### 2. Multi-Layer Anti-Spoofing AI
*   **Sensor Fusion**: Correlates GPS movement with Accelerometer/Gyroscope data to detect "Mock Location" apps.
*   **Mobility Patterns**: Analyzes historical routes to detect anomalies and "Teleportation" attacks.
*   **Geo-Consistency**: Verifies GPS coordinates against real-time weather radar and cell tower triangulation.

### 3. Smart Manual Fallback
*   **Real-time Proof**: Submit manual claims with photo/GPS/Timestamp evidence.
*   **AI Verification**: Automated review comparing manual submissions against historical weather patterns and local traffic reports.

### 4. Instant Payout System
*   **Razorpay Integration**: Simulated instant payouts to the worker's wallet.
*   **Transparency**: Full transaction and claim history available on the worker dashboard.

---

## 🏗️ System Architecture

*   **Mobile**: React Native (Expo) - Premium Dark-First UI
*   **Backend**: Node.js / Express - REST API with JWT Auth
*   **AI Layer**: Python - Scikit-learn (Random Forest & Isolation Forest simulations)
*   **Database**: MongoDB - Scalable document storage for users, claims, and fraud alerts

---

## 🛠️ Project Structure

```
GigShield/
├── mobile/            # React Native Expo App (Screens, Theme, Navigation)
├── backend/           # Node.js API (Routes, Models, Controllers)
├── ai-service/        # Python AI Models (Risk, Fraud, Trigger Engine)
└── README.md          # Submission Documentation
```

---

## 🚦 Quick Start (Prototype)

### 1. Backend
```bash
cd backend
npm install
npm run seed     # Create risk zones and demo user
npm run dev      # Start server on port 5000
```

### 2. AI Service
```bash
cd ai-service
pip install -r requirements.txt
python risk_model.py      # Test risk scoring
python fraud_detector.py  # Test anomaly detection
```

### 3. Mobile App
```bash
cd mobile
npm install
npx expo start    # Scan QR code with Expo Go app
```

---

## 💡 Why GigShield AI?
Traditional insurance is slow and manual. Gig workers can't wait weeks for a ₹500 claim. GigShield AI makes insurance **invisible**, **instant**, and **fraud-proof** using modern AI and sensor fusion.

**Built for the future of the Gig Economy.**

---

## Demo Scope

The current demo flow explicitly showcases the following deliverables inside the mobile app:

- Registration Process
- Insurance Policy Management
- Dynamic Premium Calculation
- Claims Management

### Dynamic Premium Inputs

The weekly premium is adjusted using:

- Rainfall history
- Flood-prone zones
- Air pollution level (AQI)
- Traffic congestion
- Worker operating location
- Frequency of disruptions in the area

### Automated Claim Triggers

Auto approval is designed around these trigger thresholds:

- Rainfall > 40 mm
- AQI > 300
- Traffic congestion > 80%
- Government curfew detected

### Automated Claim Flow

Disruption detected -> AI validates worker location -> Claim auto-approved -> Instant payout
