const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const User = require('../models/User.model');
const Transaction = require('../models/Transaction.model');
const Claim = require('../models/Claim.model');

// POST /api/payout/initiate
router.post('/initiate', authMiddleware, async (req, res) => {
  try {
    const { claimId, amount } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    // Simulate Razorpay sandbox delay
    await new Promise((r) => setTimeout(r, 500));

    const razorpayPayoutId = `rp_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const txn = await Transaction.create({
      userId: req.userId,
      claimId: claimId || null,
      type: 'payout',
      amount,
      status: 'success',
      paymentMethod: 'razorpay',
      razorpayPayoutId,
      description: `GigShield claim payout`,
    });

    await User.findByIdAndUpdate(req.userId, {
      $inc: { walletBalance: amount, totalPaidOut: amount },
    });

    if (claimId) {
      await Claim.findByIdAndUpdate(claimId, { status: 'approved', transactionId: txn._id, approvedBy: 'auto' });
    }

    res.json({
      success: true,
      transaction: txn,
      razorpayPayoutId,
      message: `✅ ₹${amount} credited to your wallet instantly!`,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/payout/history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(20);
    const user = await User.findById(req.userId).select('walletBalance totalPaidOut');
    res.json({ success: true, transactions, walletBalance: user.walletBalance, totalPaidOut: user.totalPaidOut });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
