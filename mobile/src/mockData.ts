export const MOCK_USER = {
  name: 'Raj Kumar',
  phone: '+91 99999 99999',
  platform: 'Swiggy',
  area: 'Velachery',
  operatingZone: 'Velachery - OMR Link',
  vehicle: 'Bike',
  premium: 42,
  basePremium: 44,
  coverage: 12000,
  walletBalance: 2100,
  riskLevel: 'Moderate',
  riskScore: 0.62,
  disruptionFrequency: '2 disruptions in the last 14 days',
  isVerified: true,
  memberSince: 'Mar 2026',
  policyId: 'GS-CHN-2048',
  payoutSpeed: '43 sec avg payout',
};

export const REGISTRATION_STEPS = [
  {
    id: 'r1',
    title: 'Identity',
    detail: 'Phone, Aadhaar and payout account verified in one flow.',
  },
  {
    id: 'r2',
    title: 'Work Profile',
    detail: 'Platform, vehicle type and operating corridor are mapped.',
  },
  {
    id: 'r3',
    title: 'Activation',
    detail: 'AI calculates a weekly premium and activates the policy instantly.',
  },
];

export const REGISTRATION_FIELDS = [
  { label: 'Mobile number', value: '+91 99999 99999' },
  { label: 'Delivery platform', value: 'Swiggy' },
  { label: 'Operating location', value: 'Velachery - OMR Link' },
  { label: 'Vehicle type', value: 'Bike' },
  { label: 'KYC status', value: 'Verified' },
  { label: 'Payout account', value: 'UPI linked' },
];

export const PREMIUM_FACTORS = [
  {
    id: 'p1',
    label: 'Rainfall history',
    reading: '68 mm in the last 7 days',
    impact: '+Rs 4',
    variant: 'red',
    explanation: 'Recent monsoon activity raises disruption probability.',
  },
  {
    id: 'p2',
    label: 'Flood-prone zones',
    reading: 'Primary route sits outside the highest flood belt',
    impact: '-Rs 2',
    variant: 'blue',
    explanation: 'Safer drainage history reduces waterlogging risk.',
  },
  {
    id: 'p3',
    label: 'Air pollution level',
    reading: 'AQI 188',
    impact: '+Rs 1',
    variant: 'yellow',
    explanation: 'Air quality is elevated but still below the claim threshold.',
  },
  {
    id: 'p4',
    label: 'Traffic congestion',
    reading: '84% peak congestion on insured hours',
    impact: '+Rs 2',
    variant: 'red',
    explanation: 'Rush-hour bottlenecks increase delivery downtime risk.',
  },
  {
    id: 'p5',
    label: 'Worker operating location',
    reading: 'Safer corridor with lower historical claims',
    impact: '-Rs 5',
    variant: 'blue',
    explanation: 'The worker operates in a micro-zone with fewer severe events.',
  },
  {
    id: 'p6',
    label: 'Disruption frequency',
    reading: '2 disruptions in 14 days',
    impact: '-Rs 2',
    variant: 'yellow',
    explanation: 'Recent incident frequency is lower than the city average.',
  },
];

export const MOCK_RISK_ZONES = [
  { id: 'z1', area: 'Velachery', risk: 'High', score: 0.82, premium: 46, color: '#D02020', active: 'Rainfall' },
  { id: 'z2', area: 'Taramani', risk: 'Moderate', score: 0.58, premium: 40, color: '#F0C020', active: 'Traffic' },
  { id: 'z3', area: 'OMR Link', risk: 'Moderate', score: 0.51, premium: 38, color: '#1040C0', active: 'AQI' },
  { id: 'z4', area: 'Perungudi', risk: 'Low', score: 0.29, premium: 34, color: '#1040C0', active: 'Clear' },
];

export const MOCK_POLICY = {
  name: 'Flex Weekly Shield',
  status: 'Active',
  renewal: 'Every Monday at 6:00 AM',
  coverageWindow: '6:00 AM - 11:00 PM',
  payoutMethod: 'Instant wallet settlement',
  autoRenew: 'Enabled',
  maxPayout: 'Rs 12,000',
  nominee: 'Priya Kumar',
  benefits: [
    'Automatic income-loss payout when disruption thresholds are met.',
    'Manual fallback claim with photo, GPS and timestamp evidence.',
    'Location-aware weekly repricing based on hyper-local risk signals.',
    'Wallet settlement with full claim and payout visibility.',
  ],
  zones: ['Velachery', 'Taramani', 'Perungudi', 'OMR Link'],
  documents: ['Aadhaar verified', 'Bike RC linked', 'UPI account linked'],
};

export const AUTO_TRIGGER_RULES = [
  {
    id: 't1',
    label: 'Rainfall',
    threshold: '> 40 mm',
    current: '52 mm',
    state: 'Triggered',
    variant: 'red',
  },
  {
    id: 't2',
    label: 'AQI',
    threshold: '> 300',
    current: '188',
    state: 'Monitoring',
    variant: 'yellow',
  },
  {
    id: 't3',
    label: 'Traffic congestion',
    threshold: '> 80%',
    current: '84%',
    state: 'Triggered',
    variant: 'red',
  },
  {
    id: 't4',
    label: 'Government curfew',
    threshold: 'Curfew detected',
    current: 'No order detected',
    state: 'Clear',
    variant: 'blue',
  },
];

export const AUTO_CLAIM_FLOW = [
  'Disruption detected from public and city feeds.',
  'AI validates worker location against the insured operating zone.',
  'Threshold match auto-approves the claim with no paperwork.',
  'Payout lands instantly in the GigShield wallet.',
];

export const MOCK_CLAIMS = [
  {
    id: 'c1',
    type: 'Automated',
    disruption: 'Heavy rainfall',
    amount: 500,
    status: 'Approved',
    date: 'Apr 02',
    area: 'Velachery',
    detail: 'Rainfall crossed 40 mm and active worker location was verified.',
    payout: 'Credited in 43 sec',
  },
  {
    id: 'c2',
    type: 'Manual',
    disruption: 'Road closure',
    amount: 350,
    status: 'Under Review',
    date: 'Apr 03',
    area: 'Taramani',
    detail: 'Photo evidence, timestamp and GPS were submitted for review.',
    payout: 'Decision expected in 8 min',
  },
  {
    id: 'c3',
    type: 'Automated',
    disruption: 'Traffic surge',
    amount: 220,
    status: 'Approved',
    date: 'Apr 01',
    area: 'OMR Link',
    detail: 'Traffic congestion crossed 80% during insured working hours.',
    payout: 'Credited in 51 sec',
  },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Premium updated',
    body: 'Weekly premium recalculated to Rs 42 using rainfall, AQI and safer-zone data.',
    date: 'Today',
    type: 'info',
  },
  {
    id: 'n2',
    title: 'Auto claim approved',
    body: 'Rainfall crossed 40 mm in Velachery. Rs 500 has been credited instantly.',
    date: '18 min ago',
    type: 'success',
  },
  {
    id: 'n3',
    title: 'Manual review active',
    body: 'Road closure evidence is being matched with traffic feeds and route telemetry.',
    date: '1 hour ago',
    type: 'warning',
  },
];

export const MOCK_WALKTHROUGH = [
  {
    title: 'Registration Process',
    description: 'Fast onboarding with worker profile, KYC and payout details.',
  },
  {
    title: 'Policy Management',
    description: 'Weekly cover, active zones and trigger rules in one place.',
  },
  {
    title: 'Dynamic Premium',
    description: 'AI reprices the weekly premium from hyper-local risk signals.',
  },
  {
    title: 'Claims Management',
    description: 'Automatic and manual claims with instant payout visibility.',
  },
];
