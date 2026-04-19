// ── Vai Taxi Courier — Parcel Pricing Engine ────────────────────
// Sprint 1: Flat-rate tiers by weight + destination surcharge.
// Rates to be confirmed by management; these are pilot defaults.

const BASE_RATES = [
  { maxKg: 1,   price: 50  },
  { maxKg: 2,   price: 75  },
  { maxKg: 5,   price: 110 },
  { maxKg: 10,  price: 160 },
  { maxKg: 20,  price: 230 },
  { maxKg: 30,  price: 310 },
  { maxKg: 50,  price: 420 },
];

const HEAVY_RATE_PER_KG = 9; // R per kg above 50 kg

// Distance surcharges applied on top of base rate
const DESTINATION_SURCHARGES = {
  'local':        0,    // Same city / rank
  'regional':     35,   // Within province
  'national':     80,   // Cross-province
  'express':      120,  // Priority next-day
};

/**
 * Calculate the shipping price for a parcel.
 * @param {number} weightKg   - Weight in kilograms
 * @param {string} destination - 'local' | 'regional' | 'national' | 'express'
 * @returns {{ base: number, surcharge: number, total: number, breakdown: string }}
 */
export const calculatePrice = (weightKg, destination = 'local') => {
  if (!weightKg || weightKg <= 0) return { base: 0, surcharge: 0, total: 0, breakdown: '' };

  let base = 0;
  const tier = BASE_RATES.find(t => weightKg <= t.maxKg);
  if (tier) {
    base = tier.price;
  } else {
    // Heavy parcel: last tier + per-kg for overage
    base = BASE_RATES[BASE_RATES.length - 1].price + (weightKg - 50) * HEAVY_RATE_PER_KG;
  }

  const surcharge = DESTINATION_SURCHARGES[destination] ?? 0;
  const total = base + surcharge;

  const destLabel = destination.charAt(0).toUpperCase() + destination.slice(1);
  const breakdown = `Base (${weightKg} kg): R ${base.toFixed(2)} + ${destLabel} surcharge: R ${surcharge.toFixed(2)}`;

  return { base, surcharge, total, breakdown };
};

/**
 * Format a number as a South African Rand string.
 * @param {number} amount
 */
export const formatZAR = (amount) =>
  `R ${Number(amount).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

export const DESTINATION_OPTIONS = [
  { value: 'local',    label: 'Local (Same City)'     },
  { value: 'regional', label: 'Regional (Province)'   },
  { value: 'national', label: 'National (Cross-Province)' },
  { value: 'express',  label: 'Express (Next-Day Priority)' },
];

export const PARCEL_STATUSES = {
  LOGGED:        'Logged',
  DISPATCHED:    'Dispatched',
  IN_TRANSIT:    'In Transit',
  ARRIVED:       'Arrived',
  COLLECTED:     'Collected',
  CANCELLED:     'Cancelled',
};

export const STATUS_COLORS = {
  Logged:     'primary',
  Dispatched: 'accent',
  'In Transit': 'warning',
  Arrived:    'success',
  Collected:  'success',
  Cancelled:  'danger',
};
