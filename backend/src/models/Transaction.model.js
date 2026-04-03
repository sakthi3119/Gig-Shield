const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    claimId: { type: mongoose.Schema.Types.ObjectId, ref: 'Claim', default: null },
    type: { type: String, enum: ['payout', 'premium_debit', 'refund', 'bonus'], required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    status: { type: String, enum: ['initiated', 'processing', 'success', 'failed', 'reversed'], default: 'initiated' },
    paymentMethod: { type: String, enum: ['wallet', 'upi', 'bank_transfer', 'razorpay'], default: 'wallet' },
    razorpayPayoutId: { type: String, default: null },
    description: { type: String },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);
