import type { Activity, Combo, Meeting, Suit, Tour, TourType } from './catalog-model.ts';

export const activities = {
  any: 'Snorkeling or diving',
  snorkel: 'Snorkeling',
  dive: 'Scuba diving',
} as const;

export const meetings = {
  any: 'Any meeting option',
  'self-drive': 'Self-drive / meet at Silfra',
  reykjavik: 'Reykjavík pickup',
} as const;

export const suits = {
  any: 'Any suit',
  drysuit: 'Drysuit',
  wetsuit: 'Wetsuit',
} as const;

export const privacies = {
  any: 'Shared or private',
  shared: 'Shared tour',
  private: 'Private tour',
} as const;

export const formats = {
  any: 'Standalone or combination',
  standalone: 'Standalone Silfra activity',
  combo: 'Combination tour',
} as const;

export const photoPrefs = {
  any: 'Photos optional',
  included: 'Underwater photos included',
} as const;

export const budgets = {
  under150: 'Under $150',
  '150-250': '$150–$250',
  '250-400': '$250–$400',
  '400-plus': '$400+',
} as const;

export type Query = Record<string, string | string[] | undefined>;
export type ActivityPref = keyof typeof activities;
export type MeetingPref = keyof typeof meetings;
export type SuitPref = keyof typeof suits;
export type PrivacyPref = keyof typeof privacies;
export type FormatPref = keyof typeof formats;
export type PhotoPref = keyof typeof photoPrefs;
export type Budget = keyof typeof budgets;

export type Preferences = {
  activity: ActivityPref;
  meeting: MeetingPref;
  suit: SuitPref;
  privacy: PrivacyPref;
  format: FormatPref;
  photos: PhotoPref;
  budget: Budget | 'any';
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function readPreferences(query: Query): Preferences {
  const activity = first(query.activity);
  const meeting = first(query.meeting);
  const suit = first(query.suit);
  const privacy = first(query.privacy);
  const format = first(query.format);
  const photos = first(query.photos);
  const budget = first(query.budget);
  return {
    activity: activity === 'snorkel' || activity === 'dive' ? activity : 'any',
    meeting: meeting === 'self-drive' || meeting === 'reykjavik' ? meeting : 'any',
    suit: suit === 'drysuit' || suit === 'wetsuit' ? suit : 'any',
    privacy: privacy === 'shared' || privacy === 'private' ? privacy : 'any',
    format: format === 'standalone' || format === 'combo' ? format : 'any',
    photos: photos === 'included' ? 'included' : 'any',
    budget: budget && budget in budgets ? budget as Budget : 'any',
  };
}

export function usdPersonAmount(entry: Tour) {
  if (!entry.price || entry.price.currency !== 'USD' || entry.price.unit !== 'person') return null;
  return entry.price.amount;
}

function matchesMeeting(entry: Tour, meeting: MeetingPref) {
  if (meeting === 'any') return true;
  if (meeting === 'self-drive') return entry.meeting === 'self-drive' || entry.meeting === 'optional-pickup';
  return entry.meeting === 'reykjavik' || entry.meeting === 'optional-pickup';
}

function matchesSuit(entry: Tour, suit: SuitPref) {
  if (suit === 'any') return true;
  if (entry.suit === 'unknown') return false;
  if (entry.suit === 'either') return true;
  return entry.suit === suit;
}

function matchesBudget(entry: Tour, budget: Preferences['budget']) {
  if (budget === 'any') return true;
  const amount = usdPersonAmount(entry);
  if (amount === null) return false;
  if (budget === 'under150') return amount < 150;
  if (budget === '150-250') return amount >= 150 && amount < 250;
  if (budget === '250-400') return amount >= 250 && amount < 400;
  return amount >= 400;
}

function budgetDistance(entry: Tour, budget: Preferences['budget']) {
  const amount = usdPersonAmount(entry);
  if (amount === null || budget === 'any') return Number.POSITIVE_INFINITY;
  if (budget === 'under150') return Math.max(0, amount - 149);
  if (budget === '150-250') return amount < 150 ? 150 - amount : Math.max(0, amount - 249);
  if (budget === '250-400') return amount < 250 ? 250 - amount : Math.max(0, amount - 399);
  return Math.max(0, 400 - amount);
}

export function matchesPreferences(entry: Tour, preferences: Preferences) {
  if (preferences.activity !== 'any' && entry.activity !== preferences.activity) return false;
  if (!matchesMeeting(entry, preferences.meeting)) return false;
  if (!matchesSuit(entry, preferences.suit)) return false;
  if (preferences.privacy !== 'any' && entry.tourType !== preferences.privacy) return false;
  if (preferences.format === 'standalone' && entry.combo !== 'none') return false;
  if (preferences.format === 'combo' && entry.combo === 'none') return false;
  if (preferences.photos === 'included' && entry.photos !== 'included') return false;
  return true;
}

export function pickTours(catalog: readonly Tour[], preferences: Preferences) {
  const matched = catalog.filter((entry) => matchesPreferences(entry, preferences));
  const exact = matched.filter((entry) => matchesBudget(entry, preferences.budget));
  const unknownPrice = matched.filter((entry) => preferences.budget !== 'any' && usdPersonAmount(entry) === null);
  const closestBudget = exact.length || unknownPrice.length
    ? []
    : [...matched].filter((entry) => usdPersonAmount(entry) !== null).sort((a, b) => budgetDistance(a, preferences.budget) - budgetDistance(b, preferences.budget)).slice(0, 3);
  return { exact, unknownPrice, closestBudget };
}

export function comparisonIds(query: Query, known: readonly string[], fallback: readonly string[]) {
  const raw = query.tour;
  const values = (Array.isArray(raw) ? raw : raw ? [raw] : []).filter((id) => known.includes(id));
  const unique = [...new Set(values)].slice(0, 3);
  return unique.length ? unique : fallback.slice(0, 3);
}

export type { Activity, Combo, Meeting, Suit, TourType };
