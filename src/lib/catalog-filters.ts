import type { Tour } from './catalog-model.ts';
import { budgets, matchesPreferences, readPreferences, usdPersonAmount, type Query } from './planner.ts';

export type CatalogFilters = ReturnType<typeof readPreferences> & {
  sort: 'recommended' | 'price' | 'rating';
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function readCatalogFilters(query: Query): CatalogFilters {
  const sort = first(query.sort);
  return {
    ...readPreferences(query),
    sort: sort === 'price' || sort === 'rating' ? sort : 'recommended',
  };
}

export function filterCatalog(catalog: readonly Tour[], filters: CatalogFilters) {
  const filtered = catalog.filter((entry) => {
    if (!matchesPreferences(entry, filters)) return false;
    if (filters.budget === 'any') return true;
    const amount = usdPersonAmount(entry);
    if (amount === null) return false;
    if (filters.budget === 'under150') return amount < 150;
    if (filters.budget === '150-250') return amount >= 150 && amount < 250;
    if (filters.budget === '250-400') return amount >= 250 && amount < 400;
    return amount >= 400;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === 'price') {
      return (a.price?.amount ?? Number.POSITIVE_INFINITY) - (b.price?.amount ?? Number.POSITIVE_INFINITY);
    }
    if (filters.sort === 'rating') {
      return (b.rating?.score ?? 0) - (a.rating?.score ?? 0);
    }
    return (b.rating?.count ?? 0) - (a.rating?.count ?? 0);
  });
}

export function catalogSearchParams(query: Query) {
  return Object.keys(query).length > 0;
}

export { budgets };
