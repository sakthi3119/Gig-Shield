const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    aadhaarId: { type: String, trim: true },
    drivingLicenseId: { type: String, trim: true },
    deliveryPlatform: {
      type: String,
      enum: ['Swiggy', 'Zomato', 'Dunzo', 'Blinkit', 'Amazon', 'Other'],
      required: true,
    },
    platformWorkerId: { type: String, trim: true },
    operatingArea: { type: String, required: true },
    selfieUrl: { type: String, default: null },
    govtIdUrl: { type: String, default: null },
    isVerified: { type: Boolean, default: false },
    isFrozen: { type: Boolean, default: false },
    freezeReason: { type: String, default: null },
    riskScore: { type: Number, default: 0.3, min: 0, max: 1 },
    premiumTier: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    weeklyPremium: { type: Number, default: 35 },
    coverageAmount: { type: Number, default: 5000 },
    walletBalance: { type: Number, default: 0 },
    deviceFingerprint: { type: String, default: null },
    fraudScore: { type: Number, default: 0, min: 0, max: 1 },
    totalClaims: { type: Number, default: 0 },
    totalPaidOut: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
