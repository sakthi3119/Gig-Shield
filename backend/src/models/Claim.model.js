const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    claimType: { type: String, enum: ['auto', 'manual'], required: true },
    disruptionType: {
      type: String,
      enum: ['heavy_rain', 'flood', 'extreme_heat', 'high_pollution', 'traffic', 'curfew', 'other'],
      required: true,
    },
    area: { type: String, required: true },
    gpsCoordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
    triggerData: {
      rainfallMm: Number,
      aqi: Number,
      trafficPct: Number,
      temperature: Number,
      curfew: Boolean,
    },
    proofImageUrl: { type: String, default: null },
    proofVideoUrl: { type: String, default: null },
    timestamp: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['pending', 'ai_review', 'approved', 'rejected', 'flagged', 'verification_required'],
      default: 'pending',
    },
    payoutAmount: { type: Number, default: 0 },
    fraudScore: { type: Number, default: 0, min: 0, max: 1 },
    fraudFlags: [{ type: String }],
    antiSpoofingResult: {
      spoofRiskScore: Number,
      layersTriggered: [String],
      recommendedAction: String,
    },
    verificationAttempts: { type: Number, default: 0 },
    rejectionReason: { type: String, default: null },
    approvedBy: { type: String, enum: ['ai', 'admin', 'auto'], default: null },
    transactionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Transaction', default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Claim', claimSchema);
