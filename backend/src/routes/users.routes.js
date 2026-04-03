const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const User = require('../models/User.model');

// GET /api/users/profile
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-__v');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/users/register
router.post('/register', authMiddleware, async (req, res) => {
  try {
    const {
      name,
      deliveryPlatform,
      platformWorkerId,
      operatingArea,
      aadhaarId,
      drivingLicenseId,
      selfieUrl,
      govtIdUrl,
      deviceFingerprint,
    } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name,
        deliveryPlatform,
        platformWorkerId,
        operatingArea,
        aadhaarId,
        drivingLicenseId,
        selfieUrl: selfieUrl || 'https://picsum.photos/200',
        govtIdUrl: govtIdUrl || 'https://picsum.photos/400/250',
        deviceFingerprint,
        isVerified: true,
      },
      { new: true }
    );

    // Calculate initial risk score and premium based on area
    const RiskZone = require('../models/RiskZone.model');
    const zone = await RiskZone.findOne({ area: new RegExp(operatingArea, 'i') });
    if (zone) {
      user.riskScore = zone.riskScore;
      user.premiumTier = zone.riskLevel === 'high' ? 'high' : zone.riskLevel === 'medium' ? 'medium' : 'low';
      user.weeklyPremium = zone.weeklyPremium;
      user.coverageAmount = zone.riskLevel === 'high' ? 10000 : zone.riskLevel === 'medium' ? 7500 : 5000;
      await user.save();
    }

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/users/dashboard
router.get('/dashboard', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-__v');
    const RiskZone = require('../models/RiskZone.model');
    const Claim = require('../models/Claim.model');
    const Transaction = require('../models/Transaction.model');

    const zone = await RiskZone.findOne({ area: new RegExp(user.operatingArea, 'i') });
    const recentClaims = await Claim.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(5);
    const recentTransactions = await Transaction.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(5);

    res.json({
      success: true,
      dashboard: {
        user: {
          name: user.name,
          phone: user.phone,
          deliveryPlatform: user.deliveryPlatform,
          operatingArea: user.operatingArea,
          isVerified: user.isVerified,
        },
        insurance: {
          weeklyPremium: user.weeklyPremium,
          coverageAmount: user.coverageAmount,
          premiumTier: user.premiumTier,
          riskScore: user.riskScore,
        },
        wallet: {
          balance: user.walletBalance,
          totalPaidOut: user.totalPaidOut,
        },
        riskZone: zone || null,
        recentClaims,
        recentTransactions,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
