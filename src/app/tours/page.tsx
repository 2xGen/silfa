import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { FaqList } from '@/components/faq-list';
import { JsonLd } from '@/components/json-ld';
import { AffiliateNote } from '@/components/tour-card';
import { CatalogBrowser } from '@/components/catalog-browser';
import { PlannerCallout } from '@/components/chrome';
import { reviewedTours } from '@/lib/catalog';
import { catalogSearchParams, filterCatalog, readCatalogFilters } from '@/lib/catalog-filters';
import { toursFaqs } from '@/lib/faqs';
import type { Query } from '@/lib/planner';
import { breadcrumbList, schemaGraph, tourItemList, webPage } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Fissure Tours | Compare Snorkeling, Diving & Combos';
const description = 'Compare Silfra fissure tours in Iceland: snorkeling, scuba diving, self-drive meetings, Reykjavík pickup, Golden Circle combinations and private trips.';
const crumbs = [{ href: '/tours', label: 'Silfra fissure tours' }];

type Props = { searchParams: Promise<Query> };

export async function generateMetadata({ searchParams }: Props) {
  return { ...pageMetadata(title, description, '/tours', catalogSearchParams(await searchParams)), title: { absolute: title } };
}

export default async function ToursPage({ searchParams }: Props) {
  const query = await searchParams;
  const filters = readCatalogFilters(query);
  const tours = filterCatalog(reviewedTours, filters);
  const structuredData = schemaGraph([
    webPage({ path: '/tours', name: 'Silfra fissure tours', description, type: 'CollectionPage' }),
    breadcrumbList('/tours', crumbs),
    tourItemList('/tours', 'Silfra fissure tours', tours),
  ]);

  return (
    <div className="wrap inner-page tours-page">
      <Breadcrumbs crumbs={crumbs} />
      <header className="page-intro tours-intro">
        <p className="eyebrow">Thingvellir National Park</p>
        <h1>Silfra fissure tours</h1>
        <p>Compare independent Silfra snorkeling, diving and combination tours in Iceland. Filter by activity, meeting point, suit, privacy, photos and starting price.</p>
        <p className="tours-count">{reviewedTours.length} tour {reviewedTours.length === 1 ? 'option' : 'options'} · Snorkeling, diving and combinations</p>
      </header>
      <AffiliateNote />
      <CatalogBrowser tours={tours} filters={filters} action="/tours" />
      <section className="tours-section">
        <h2>What to compare before booking a Silfra tour</h2>
        <ul className="check-list">
          <li>Snorkeling or scuba diving</li>
          <li>Self-drive meeting or Reykjavík pickup</li>
          <li>Drysuit, wetsuit or a choice of both</li>
          <li>Shared or private experience</li>
          <li>Standalone activity or combination tour</li>
          <li>Included underwater photographs</li>
          <li>Total price, duration and participation requirements</li>
        </ul>
        <nav className="tours-choice-grid" aria-label="Related Silfra pages">
          <Link className="tours-choice" href="/snorkeling">
            <span>
              <small>Snorkeling</small>
              <strong>Silfra snorkeling</strong>
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link className="tours-choice" href="/diving">
            <span>
              <small>Scuba</small>
              <strong>Silfra diving</strong>
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link className="tours-choice" href="/compare">
            <span>
              <small>Side by side</small>
              <strong>Compare tours</strong>
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </section>
      <div className="section">
        <FaqList items={toursFaqs} heading="Silfra fissure tours FAQ" />
      </div>
      <PlannerCallout />
      <JsonLd data={structuredData} />
    </div>
  );
}
