export const activities = {
  snorkel: 'Snorkeling',
  dive: 'Scuba diving',
} as const;

export const suits = {
  drysuit: 'Drysuit',
  wetsuit: 'Wetsuit',
  either: 'Wetsuit or drysuit',
  unknown: 'Suit type to confirm',
} as const;

export const meetings = {
  'self-drive': 'Meet at Silfra / self-drive',
  reykjavik: 'Reykjavík pickup',
  'optional-pickup': 'Self-drive or optional Reykjavík transfer',
} as const;

export const combos = {
  none: 'Standalone Silfra activity',
  'golden-circle': 'Golden Circle combination',
  'lava-tunnel': 'Lava tunnel combination',
  'sky-lagoon': 'Sky Lagoon combination',
  flyover: 'FlyOver Iceland combination',
} as const;

export const photoStatuses = {
  included: 'Underwater photos included',
  excluded: 'Photos not included',
  unknown: 'Photo inclusion to confirm',
} as const;

export type Activity = keyof typeof activities;
export type Suit = keyof typeof suits;
export type Meeting = keyof typeof meetings;
export type Combo = keyof typeof combos;
export type PhotoStatus = keyof typeof photoStatuses;
export type TourType = 'private' | 'shared' | 'unknown';
export type PricingUnit = 'person' | 'group' | 'vehicle';

export type Rate = {
  amount: number;
  currency: string;
  unit: PricingUnit;
  source: string;
  checked: string;
};

export type Tour = {
  id: string;
  viatorCode: string;
  title: string;
  destination: 'silfra';
  activity: Activity;
  suit: Suit;
  meeting: Meeting;
  tourType: TourType;
  photos: PhotoStatus;
  combo: Combo;
  durationMinutes: number | null;
  price: Rate | null;
  rating: { score: number; count: number } | null;
  url: string;
  listingPhoto?: string;
  supplier: string | null;
  description: string;
  confirm: string;
  availability: 'available' | 'unknown';
};

export function isSilfraTour(entry: { destination?: string }): entry is Tour {
  return entry.destination === 'silfra';
}

export function isSnorkel(entry: Pick<Tour, 'activity'>) {
  return entry.activity === 'snorkel';
}

export function isDive(entry: Pick<Tour, 'activity'>) {
  return entry.activity === 'dive';
}

export function isStandalone(entry: Pick<Tour, 'combo'>) {
  return entry.combo === 'none';
}

export function isSharedSnorkel(entry: Pick<Tour, 'activity' | 'tourType' | 'combo'>) {
  return entry.activity === 'snorkel' && entry.tourType === 'shared' && entry.combo === 'none';
}

export function durationLabel(minutes: number | null) {
  if (!minutes) return 'Duration to confirm';
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${minutes} minutes`;
  if (!rest) return hours === 1 ? '1 hour' : `${hours} hours`;
  return `${hours} hour${hours === 1 ? '' : 's'} ${rest} minutes`;
}

export function formatPrice(price: Rate | null) {
  if (!price) return null;
  const amount = price.amount.toLocaleString('en-US', { maximumFractionDigits: 2 });
  const symbol = price.currency === 'USD' ? '$' : price.currency === 'EUR' ? '€' : '';
  return `${symbol}${amount} ${price.currency} / ${price.unit}`;
}
