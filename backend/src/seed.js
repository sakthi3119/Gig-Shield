require('dotenv').config();
const mongoose = require('mongoose');

const RiskZone = require('./models/RiskZone.model');
const User = require('./models/User.model');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gigshield';

const riskZones = [
  {
    area: 'Velachery',
    city: 'Chennai',
    riskScore: 0.85,
    riskLevel: 'high',
    weeklyPremium: 50,
    floodZone: true,
    historicalDisruptionCount: 42,
    coordinates: { lat: 12.9815, lng: 80.2180 },
    color: '#FF4444',
    activeDisruptions: [
      {
        type: 'heavy_rain',
        severity: 'high',
        startTime: new Date(),
        description: 'Rainfall exceeds 55mm — roads flooded',
      },
    ],
  },
  {
    area: 'T Nagar',
    city: 'Chennai',
    riskScore: 0.55,
    riskLevel: 'medium',
    weeklyPremium: 35,
    floodZone: false,
    historicalDisruptionCount: 18,
    coordinates: { lat: 13.0418, lng: 80.2341 },
    color: '#FFA500',
    activeDisruptions: [],
  },
  {
    area: 'Anna Nagar',
    city: 'Chennai',
    riskScore: 0.25,
    riskLevel: 'low',
    weeklyPremium: 20,
    floodZone: false,
    historicalDisruptionCount: 6,
    coordinates: { lat: 13.0850, lng: 80.2101 },
    color: '#44BB44',
    activeDisruptions: [],
  },
  {
    area: 'Tambaram',
    city: 'Chennai',
    riskScore: 0.7,
    riskLevel: 'high',
    weeklyPremium: 50,
    floodZone: true,
    historicalDisruptionCount: 35,
    coordinates: { lat: 12.9249, lng: 80.1000 },
    color: '#FF4444',
    activeDisruptions: [],
  },
  {
    area: 'Guindy',
    city: 'Chennai',
    riskScore: 0.62,
    riskLevel: 'medium',
    weeklyPremium: 35,
    floodZone: false,
    historicalDisruptionCount: 22,
    coordinates: { lat: 13.0067, lng: 80.2206 },
    color: '#FFA500',
    activeDisruptions: [],
  },
  {
    area: 'Adyar',
    city: 'Chennai',
    riskScore: 0.78,
    riskLevel: 'high',
    weeklyPremium: 50,
    floodZone: true,
    historicalDisruptionCount: 38,
    coordinates: { lat: 13.0067, lng: 80.2560 },
    color: '#FF4444',
    activeDisruptions: [],
  },
  {
    area: 'Porur',
    city: 'Chennai',
    riskScore: 0.45,
    riskLevel: 'medium',
    weeklyPremium: 35,
    floodZone: false,
    historicalDisruptionCount: 14,
    coordinates: { lat: 13.0353, lng: 80.1561 },
    color: '#FFA500',
    activeDisruptions: [],
  },
  {
    area: 'Sholinganallur',
    city: 'Chennai',
    riskScore: 0.3,
    riskLevel: 'low',
    weeklyPremium: 20,
    floodZone: false,
    historicalDisruptionCount: 8,
    coordinates: { lat: 12.9004, lng: 80.2272 },
    color: '#44BB44',
    activeDisruptions: [],
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear and reseed risk zones
    await RiskZone.deleteMany({});
    await RiskZone.insertMany(riskZones);
    console.log(`✅ Seeded ${riskZones.length} risk zones`);

    // Create a demo user
    await User.deleteMany({ phone: '9999999999' });
    await User.create({
      name: 'Raj Kumar (Demo)',
      phone: '9999999999',
      deliveryPlatform: 'Swiggy',
      platformWorkerId: 'SWG-98765',
      operatingArea: 'Velachery',
      isVerified: true,
      riskScore: 0.85,
      premiumTier: 'high',
      weeklyPremium: 50,
      coverageAmount: 10000,
      walletBalance: 1500,
      totalClaims: 3,
      totalPaidOut: 1500,
    });
    console.log('✅ Created demo user: phone 9999999999, OTP 123456');

    console.log('\n🎉 Seed complete! Start backend with: npm run dev');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
