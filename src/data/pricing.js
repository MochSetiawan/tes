export const pricingData = [
  {
    id: 1,
    name: 'Basic',
    speed: '5 Mbps',
    tier: 'basic',
    pricing: [
      { duration: '1 hour', price: 5000, code: 'Basic_1h' },
      { duration: '2 hours', price: 10000, code: 'Basic_2h' },
      { duration: '4 hours', price: 15000, code: 'Basic_4h' },
      { duration: '1 month', price: 100000, bestValue: true, code: 'Basic_1m' }
    ],
    recommended: false
  },
  {
    id: 2,
    name: 'Pro',
    speed: '10 Mbps',
    tier: 'pro',
    pricing: [
      { duration: '1 hour', price: 10000, code: 'Pro_1h' },
      { duration: '2 hours', price: 20000, code: 'Pro_2h' },
      { duration: '4 hours', price: 30000, code: 'Pro_4h' },
      { duration: '1 month', price: 200000, bestValue: true, code: 'Pro_1m' }
    ],
    recommended: true
  },
  {
    id: 3,
    name: 'Ultra',
    speed: '20 Mbps',
    tier: 'ultra',
    pricing: [
      { duration: '1 hour', price: 20000, code: 'Ultra_1h' },
      { duration: '2 hours', price: 40000, code: 'Ultra_2h' },
      { duration: '4 hours', price: 60000, code: 'Ultra_4h' },
      { duration: '1 month', price: 400000, bestValue: true, code: 'Ultra_1m' }
    ],
    recommended: false
  }
];

export const formatPrice = (price) => {
  return `Rp ${price.toLocaleString('id-ID')}`;
};