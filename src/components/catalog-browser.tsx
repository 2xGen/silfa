import { TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import type { Tour } from '@/lib/catalog';
import type { CatalogFilters } from '@/lib/catalog-filters';
import { activities, budgets, formats, meetings, photoPrefs, privacies, suits } from '@/lib/planner';

export function CatalogBrowser({ tours, filters, action }: { tours: readonly Tour[]; filters: CatalogFilters; action: string }) {
  return (
    <>
      <form className="catalog-filters" method="get" action={action} aria-labelledby="catalog-filters-heading">
        <h2 id="catalog-filters-heading">Find your Silfra tour</h2>
        <label>Activity
          <select name="activity" defaultValue={filters.activity}>
            {Object.entries(activities).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>Getting there
          <select name="meeting" defaultValue={filters.meeting}>
            {Object.entries(meetings).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>Suit
          <select name="suit" defaultValue={filters.suit}>
            {Object.entries(suits).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>Shared or private
          <select name="privacy" defaultValue={filters.privacy}>
            {Object.entries(privacies).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>Trip format
          <select name="format" defaultValue={filters.format}>
            {Object.entries(formats).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>Photos
          <select name="photos" defaultValue={filters.photos}>
            {Object.entries(photoPrefs).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>Budget per person
          <select name="budget" defaultValue={filters.budget}>
            <option value="any">Any</option>
            {Object.entries(budgets).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>Sort by
          <select name="sort" defaultValue={filters.sort}>
            <option value="recommended">Most reviewed</option>
            <option value="price">Lowest starting price</option>
            <option value="rating">Highest rating</option>
          </select>
        </label>
        <button className="button button-blue" type="submit">Update results</button>
      </form>
      <p className="catalog-count">{tours.length} tour {tours.length === 1 ? 'option' : 'options'}</p>
      {tours.length ? <TourCollection entries={tours} variant="horizontal" /> : <EmptyCatalog title="No Silfra tours match these filters" />}
    </>
  );
}
