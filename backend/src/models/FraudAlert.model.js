const mongoose = require('mongoose');

const fraudAlertSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    claimId: { type: mongoose.Schema.Types.ObjectId, ref: 'Claim', default: null },
    alertType: {
      type: String,
      enum: [
        'duplicate_claim',
        'impossible_speed',
        'weather_mismatch',
        'gps_spoofing',
        'device_tampering',
        'coordinated_fraud',
        'suspicious_pattern',
      ],
      required: true,
    },
    severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
    fraudScore: { type: Number, required: true, min: 0, max: 1 },
    description: { type: String, required: true },
    evidence: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: { type: String, enum: ['open', 'investigating', 'resolved', 'false_positive'], default: 'open' },
    resolvedBy: { type: String, default: null },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FraudAlert', fraudAlertSchema);
