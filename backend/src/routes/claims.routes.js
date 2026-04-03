const express = require('express');
const router = express.Router();
const axios = require('axios');
const authMiddleware = require('../middleware/auth.middleware');
const Claim = require('../models/Claim.model');
const User = require('../models/User.model');
const FraudAlert = require('../models/FraudAlert.model');
const Transaction = require('../models/Transaction.model');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';


// POST /api/claims/trigger - Parametric auto-trigger
router.post('/trigger', authMiddleware, async (req, res) => {
  try {
    const { area, rainfallMm, aqi, trafficPct, temperature, curfew } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    if (user.isFrozen) return res.status(403).json({ success: false, message: 'Account frozen due to fraud suspicion' });

    // 1. Call AI-Service Trigger Evaluation
    const triggerResponse = await axios.post(`${AI_SERVICE_URL}/evaluate-trigger`, {
      reading: {
        area: area || user.operatingArea || 'Velachery',
        rainfall_mm: rainfallMm || 0,
        aqi: aqi || 100,
        traffic_pct: trafficPct || 30,
        temperature_c: temperature || 30,
        curfew: !!curfew,
        confidence: 0.98
      },
      policy: {
        user_id: user._id.toString(),
        area: user.operatingArea || 'Velachery',
        premium_tier: user.premiumTier || 'medium',
        active: !user.isFrozen,
        claims_today: 0,
        max_claims_per_day: 1
      }
    });

    const decision = triggerResponse.data;

    if (!decision.should_trigger) {
      return res.json({ success: true, triggered: false, message: decision.message });
    }

    // 2. Run Fraud Detection if triggered
    const fraudResponse = await axios.post(`${AI_SERVICE_URL}/detect-fraud`, {
      user_id: user._id.toString(),
      claim_id: 'pending_' + Date.now(),
      area: area || user.operatingArea || 'Velachery',
      worker_home_area: user.operatingArea || 'Velachery',
      gps_lat: 12.9815, 
      gps_lng: 80.2180,
      timestamp: new Date().toISOString(),
      claim_type: 'auto',
      disruption_type: decision.triggered_events[0],
      rainfall_mm: rainfallMm || 0,
      aqi: aqi || 100,
      traffic_pct: trafficPct || 30,
      claims_last_7_days: user.totalClaims > 3 ? 4 : 0,
      claims_last_30_days: user.totalClaims,
      nearby_claims_count: Math.floor(Math.random() * 5)
    });

    const fraudResult = fraudResponse.data;

    let claimStatus = 'approved';
    if (fraudResult.severity === 'critical') claimStatus = 'rejected';
    else if (fraudResult.severity === 'high') claimStatus = 'flagged';
    else if (fraudResult.severity === 'medium') claimStatus = 'verification_required';

    const claim = await Claim.create({
      userId: req.userId,
      claimType: 'auto',
      disruptionType: decision.triggered_events[0],
      area: area || user.operatingArea,
      triggerData: req.body,
      status: claimStatus,
      payoutAmount: claimStatus === 'approved' ? decision.total_payout : 0,
      fraudScore: fraudResult.fraud_score,
      fraudFlags: fraudResult.anomaly_flags,
      antiSpoofingResult: {
        spoofRiskScore: fraudResult.fraud_score,
        recommendedAction: fraudResult.recommended_action
      },
      approvedBy: claimStatus === 'approved' ? 'ai_engine' : null,
    });

    if (claimStatus === 'approved') {
      await Transaction.create({
        userId: req.userId,
        claimId: claim._id,
        type: 'payout',
        amount: decision.total_payout,
        status: 'success',
        description: decision.message,
      });
      await User.findByIdAndUpdate(req.userId, {
        $inc: { walletBalance: decision.total_payout, totalClaims: 1, totalPaidOut: decision.total_payout },
      });
    }

    if (fraudResult.severity !== 'low') {
      await FraudAlert.create({
        userId: req.userId,
        claimId: claim._id,
        alertType: 'ai_anomaly_detected',
        severity: fraudResult.severity,
        fraudScore: fraudResult.fraud_score,
        description: fraudResult.explanation,
        evidence: { layer_scores: fraudResult.layer_scores, flags: fraudResult.anomaly_flags },
      });
    }

    res.json({
      success: true,
      triggered: true,
      claim,
      message: decision.message,
      explanation: fraudResult.explanation
    });

  } catch (err) {
    console.error('AI Service Error:', err.message);
    res.status(500).json({ success: false, message: 'AI-Service analysis failed. Status: Internal System Check.' });
  }
});

// POST /api/claims/manual - Manual claim submission
router.post('/manual', authMiddleware, async (req, res) => {
  try {
    const { area, disruptionType, gpsLat, gpsLng, proofImageUrl, description } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    // Call Fraud Detector for manual claim
    const fraudResponse = await axios.post(`${AI_SERVICE_URL}/detect-fraud`, {
      user_id: user._id.toString(),
      claim_id: 'manual_' + Date.now(),
      area: area || user.operatingArea || 'Velachery',
      worker_home_area: user.operatingArea || 'Velachery',
      gps_lat: gpsLat || 12.98,
      gps_lng: gpsLng || 80.21,
      timestamp: new Date().toISOString(),
      claim_type: 'manual',
      disruption_type: disruptionType || 'other',
      claims_last_7_days: 0,
      claims_last_30_days: user.totalClaims,
      nearby_claims_count: 0
    });

    const fraudResult = fraudResponse.data;

    const claim = await Claim.create({
      userId: req.userId,
      claimType: 'manual',
      disruptionType: disruptionType || 'other',
      area: area || user.operatingArea,
      gpsCoordinates: { lat: gpsLat, lng: gpsLng },
      proofImageUrl: proofImageUrl || null,
      status: 'ai_review',
      payoutAmount: 0, 
      fraudScore: fraudResult.fraud_score,
      fraudFlags: fraudResult.anomaly_flags,
    });

    await User.findByIdAndUpdate(req.userId, { $inc: { totalClaims: 1 } });

    res.json({
      success: true,
      claim,
      message: '📋 Manual claim logged. ' + fraudResult.explanation,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/claims - Get user's claims
router.get('/', authMiddleware, async (req, res) => {
  try {
    const claims = await Claim.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json({ success: true, claims });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/claims/:id
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const claim = await Claim.findOne({ _id: req.params.id, userId: req.userId });
    if (!claim) return res.status(404).json({ success: false, message: 'Claim not found' });
    res.json({ success: true, claim });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
