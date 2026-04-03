const mongoose = require('mongoose');

const riskZoneSchema = new mongoose.Schema(
  {
    area: { type: String, required: true, unique: true },
    city: { type: String, default: 'Chennai' },
    riskScore: { type: Number, required: true, min: 0, max: 1 },
    riskLevel: { type: String, enum: ['low', 'medium', 'high', 'critical'], required: true },
    weeklyPremium: { type: Number, required: true },
    activeDisruptions: [
      {
        type: { type: String },
        severity: String,
        startTime: Date,
        endTime: Date,
        description: String,
      },
    ],
    historicalDisruptionCount: { type: Number, default: 0 },
    floodZone: { type: Boolean, default: false },
    coordinates: {
      lat: Number,
      lng: Number,
    },
    color: { type: String, default: '#FF6B6B' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RiskZone', riskZoneSchema);
