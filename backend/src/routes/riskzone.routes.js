const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const RiskZone = require('../models/RiskZone.model');

// GET /api/riskzones - all zones
router.get('/', async (req, res) => {
  try {
    const zones = await RiskZone.find().sort({ riskScore: -1 });
    res.json({ success: true, zones });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/riskzones/:area
router.get('/:area', async (req, res) => {
  try {
    const zone = await RiskZone.findOne({ area: new RegExp(req.params.area, 'i') });
    if (!zone) return res.status(404).json({ success: false, message: 'Zone not found' });

    // Simulate live weather data
    const liveData = {
      rainfallMm: parseFloat((Math.random() * 60).toFixed(1)),
      aqi: Math.floor(Math.random() * 400),
      trafficPct: Math.floor(Math.random() * 100),
      temperature: parseFloat((28 + Math.random() * 15).toFixed(1)),
      humidity: Math.floor(Math.random() * 100),
      lastUpdated: new Date(),
    };

    res.json({ success: true, zone, liveData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/riskzones/check/disruptions - active disruptions
router.get('/check/disruptions', async (req, res) => {
  try {
    const zones = await RiskZone.find({ 'activeDisruptions.0': { $exists: true } });
    const disruptions = zones.flatMap((z) =>
      z.activeDisruptions.map((d) => ({
        area: z.area,
        ...d,
        riskLevel: z.riskLevel,
      }))
    );
    res.json({ success: true, disruptions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
