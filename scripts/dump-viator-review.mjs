import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseEnv } from 'node:util';

const root = new URL('../', import.meta.url);
const projectRoot = decodeURIComponent(root.pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const apiKey = parseEnv(await readFile(join(projectRoot, '.env.local'), 'utf8')).VIATOR_API_KEY?.trim();
if (!apiKey) throw new Error('missing api key');

const selected = JSON.parse(await readFile(join(projectRoot, '.viator-cache/selected-snapshot.json'), 'utf8'));
const codes = Object.keys(selected.products);
const response = await fetch('https://api.viator.com/partner/products/bulk', {
  method: 'POST',
  headers: {
    'exp-api-key': apiKey,
    Accept: 'application/json;version=2.0',
    'Accept-Language': 'en-US',
    'Content-Type': 'application/json;version=2.0',
  },
  body: JSON.stringify({ productCodes: codes }),
});
if (!response.ok) throw new Error(`bulk lookup failed: ${response.status}`);
const products = await response.json();

const review = products.map((product) => ({
  productCode: product.productCode,
  status: product.status,
  title: product.title,
  productUrl: product.productUrl,
  destination: product.destinations,
  supplier: product.supplier?.name ?? null,
  description: product.description,
  duration: product.itinerary?.duration ?? null,
  privateTour: product.itinerary?.privateTour ?? null,
  itineraryType: product.itinerary?.itineraryType ?? null,
  itineraryItems: (product.itinerary?.itineraryItems ?? []).map((item) => ({
    description: item.description ?? item.pointOfInterestLocation?.location?.name ?? null,
    duration: item.duration ?? null,
    admissionIncluded: item.admissionIncluded ?? null,
  })),
  logistics: product.logistics ?? null,
  inclusions: product.inclusions ?? [],
  exclusions: product.exclusions ?? [],
  additionalInfo: product.additionalInfo ?? [],
  bookingQuestions: product.bookingQuestions ?? [],
  pricingType: product.pricingInfo?.type ?? null,
  cancellation: product.cancellationPolicy ?? null,
  reviews: product.reviews ? { score: product.reviews.combinedAverageRating, count: product.reviews.totalReviews } : null,
  cover: selected.products[product.productCode]?.image ?? null,
}));

await writeFile(join(projectRoot, '.viator-cache/review.json'), `${JSON.stringify(review, null, 2)}\n`);
console.log(`Wrote review notes for ${review.length} products`);
