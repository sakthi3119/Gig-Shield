const express = require('express');
const router = express.Router();
const User = require('../models/User.model');
const Claim = require('../models/Claim.model');
const FraudAlert = require('../models/FraudAlert.model');
const Transaction = require('../models/Transaction.model');
const RiskZone = require('../models/RiskZone.model');

// Simple admin auth middleware
const adminAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'No token' });
  const jwt = require('jsonwebtoken');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'gigshield_secret');
    if (decoded.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin only' });
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// GET /api/admin/stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const [totalUsers, totalClaims, openFraudAlerts, totalTransactions] = await Promise.all([
      User.countDocuments(),
      Claim.countDocuments(),
      FraudAlert.countDocuments({ status: 'open' }),
      Transaction.countDocuments({ type: 'payout', status: 'success' }),
    ]);

    const payoutAgg = await Transaction.aggregate([
      { $match: { type: 'payout', status: 'success' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const premiumAgg = await Transaction.aggregate([
      { $match: { type: 'premium_debit' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const totalPaidOut = payoutAgg[0]?.total || 0;
    const totalPremium = premiumAgg[0]?.total || 0;
    const lossRatio = totalPremium > 0 ? ((totalPaidOut / totalPremium) * 100).toFixed(2) : 'N/A';

    const claimsByStatus = await Claim.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalClaims,
        openFraudAlerts,
        totalPaidOut,
        lossRatio,
        claimsByStatus,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/fraud-alerts
router.get('/fraud-alerts', adminAuth, async (req, res) => {
  try {
    const alerts = await FraudAlert.find().sort({ createdAt: -1 }).limit(50).populate('userId', 'name phone');
    res.json({ success: true, alerts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/users
router.get('/users', adminAuth, async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).select('-__v');
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/freeze/:userId
router.post('/freeze/:userId', adminAuth, async (req, res) => {
  try {
    const { reason } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isFrozen: true, freezeReason: reason || 'Admin action' },
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, message: `Account frozen: ${user.name}`, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/unfreeze/:userId
router.post('/unfreeze/:userId', adminAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isFrozen: false, freezeReason: null },
      { new: true }
    );
    res.json({ success: true, message: `Account unfrozen: ${user.name}`, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/admin/approve-claim/:claimId
router.post('/approve-claim/:claimId', adminAuth, async (req, res) => {
  try {
    const claim = await Claim.findByIdAndUpdate(
      req.params.claimId,
      { status: 'approved', approvedBy: 'admin' },
      { new: true }
    );
    if (!claim) return res.status(404).json({ success: false, message: 'Claim not found' });

    // Create payout
    await Transaction.create({
      userId: claim.userId,
      claimId: claim._id,
      type: 'payout',
      amount: claim.payoutAmount,
      status: 'success',
      paymentMethod: 'wallet',
      description: 'Admin approved claim payout',
    });
    await User.findByIdAndUpdate(claim.userId, {
      $inc: { walletBalance: claim.payoutAmount, totalPaidOut: claim.payoutAmount },
    });

    res.json({ success: true, message: 'Claim approved and payout initiated', claim });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/claims
router.get('/claims', adminAuth, async (req, res) => {
  try {
    const claims = await Claim.find().sort({ createdAt: -1 }).limit(50).populate('userId', 'name phone operatingArea');
    res.json({ success: true, claims });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
