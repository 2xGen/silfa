import assert from 'node:assert/strict';
import test from 'node:test';
import { isDive, isSharedSnorkel, isSnorkel } from '../src/lib/catalog-model.ts';
import { pickTours, readPreferences } from '../src/lib/planner.ts';
import { filterCatalog, readCatalogFilters } from '../src/lib/catalog-filters.ts';
import { tourBookingUrl } from '../src/lib/tour-booking.ts';

const sample = {
  id: 'sample-snorkel',
  viatorCode: 'TEST1',
  title: 'Sample Silfra snorkel',
  destination: 'silfra',
  activity: 'snorkel',
  suit: 'drysuit',
  meeting: 'self-drive',
  tourType: 'shared',
  photos: 'included',
  combo: 'none',
  durationMinutes: 180,
  price: { amount: 138, currency: 'USD', unit: 'person', source: 'https://www.viator.com', checked: '2026-12-25' },
  rating: { score: 4.9, count: 12 },
  url: 'https://www.viator.com/tours/example',
  supplier: 'Sample operator',
  description: 'Sample',
  confirm: 'Confirm the meeting point.',
  availability: 'unknown',
};

test('snorkeling and diving stay distinct', () => {
  assert.equal(isSnorkel(sample), true);
  assert.equal(isDive(sample), false);
  assert.equal(isSharedSnorkel(sample), true);
});

test('planner reads Silfra preferences and falls back without inventing tours', () => {
  const preferences = readPreferences({ activity: 'snorkel', meeting: 'self-drive', suit: 'drysuit', privacy: 'shared', format: 'standalone', photos: 'included', budget: 'under150' });
  const result = pickTours([sample], preferences);
  assert.equal(result.exact.length, 1);
  const empty = pickTours([], preferences);
  assert.equal(empty.exact.length + empty.closestBudget.length, 0);
});

test('catalog filters keep activity and meeting separate', () => {
  const filters = readCatalogFilters({ activity: 'snorkel', meeting: 'self-drive' });
  assert.equal(filterCatalog([sample], filters).length, 1);
  assert.equal(filterCatalog([sample], { ...filters, activity: 'dive' }).length, 0);
  assert.equal(filterCatalog([sample], { ...filters, meeting: 'reykjavik' }).length, 0);
});

test('Viator booking links receive the site campaign tag', () => {
  const url = new URL(tourBookingUrl('https://www.viator.com/tours/Reykjavik/example/d905-TEST1'));
  assert.equal(url.searchParams.get('campaign'), 'silfrafissure');
});
