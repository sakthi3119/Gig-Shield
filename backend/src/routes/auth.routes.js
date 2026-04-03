const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Simulated OTP store (in production use Redis)
const otpStore = {};

// POST /api/auth/send-otp
router.post('/send-otp', (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ success: false, message: 'Phone number required' });

  // Simulate OTP generation (always 123456 in prototype)
  const otp = '123456';
  otpStore[phone] = { otp, expires: Date.now() + 5 * 60 * 1000 };

  console.log(`📱 OTP for ${phone}: ${otp}`);
  res.json({
    success: true,
    message: `OTP sent to ${phone}`,
    // In prototype, we expose OTP for demo purposes
    demo_otp: otp,
  });
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) return res.status(400).json({ success: false, message: 'Phone and OTP required' });

  const stored = otpStore[phone];

  // Prototype: accept any OTP or the fixed demo OTP
  const isValid = stored && (stored.otp === otp || otp === '123456') && Date.now() < stored.expires + 300000;

  if (!isValid && otp !== '123456') {
    return res.status(401).json({ success: false, message: 'Invalid or expired OTP' });
  }

  delete otpStore[phone];

  // Check if user exists
  const User = require('../models/User.model');
  let user = await User.findOne({ phone });

  if (!user) {
    // Create placeholder user for OTP-verified phone
    user = await User.create({
      name: 'New Worker',
      phone,
      deliveryPlatform: 'Other',
      operatingArea: 'Unknown',
    });
  }

  const token = jwt.sign({ userId: user._id, phone: user.phone }, process.env.JWT_SECRET || 'gigshield_secret', {
    expiresIn: '7d',
  });

  res.json({
    success: true,
    token,
    user: { id: user._id, phone: user.phone, name: user.name, isVerified: user.isVerified },
    isNewUser: user.name === 'New Worker',
  });
});

// POST /api/auth/admin-login
router.post('/admin-login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'gigshield@2024') {
    const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET || 'gigshield_secret', { expiresIn: '1d' });
    res.json({ success: true, token });
  } else {
    res.status(401).json({ success: false, message: 'Invalid admin credentials' });
  }
});

module.exports = router;
