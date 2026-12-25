import { Columns3 } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ComparePicker } from '@/components/compare-picker';
import { FaqList } from '@/components/faq-list';
import { JsonLd } from '@/components/json-ld';
import { AffiliateNote, TourCard } from '@/components/tour-card';
import { durationLabel, meetings, photoStatuses, reviewedTours, suits } from '@/lib/catalog';
import { compareFaqs } from '@/lib/faqs';
import { comparisonIds, type Query } from '@/lib/planner';
import { breadcrumbList, schemaGraph, webPage } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';

const title = 'Compare Silfra Tours | Side-by-Side Comparison';
const description = 'Compare up to three Silfra tours side by side: activity, meeting point, suit, photos, duration and starting cost.';
const crumbs = [{ href: '/compare', label: 'Compare Silfra tours' }];

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }) {
  return { ...pageMetadata(title, description, '/compare', Object.keys(await searchParams).length > 0), title: { absolute: title } };
}

export default async function ComparePage({ searchParams }: { searchParams: Promise<Query> }) {
  const selectedIds = comparisonIds(await searchParams, reviewedTours.map(({ id }) => id), reviewedTours.map(({ id }) => id));
  const selected = selectedIds.flatMap((id) => reviewedTours.find((entry) => entry.id === id) ?? []);
  const structuredData = schemaGraph([
    webPage({ path: '/compare', name: 'Compare Silfra tours', description }),
    breadcrumbList('/compare', crumbs),
  ]);

  return (
    <div className="wrap inner-page">
      <Breadcrumbs crumbs={crumbs} />
      <header className="page-intro"><p className="eyebrow"><Columns3 size={18} /> Side by side</p><h1>Compare Silfra tours</h1><p>{description}</p></header>
      <ComparePicker key={selectedIds.join(',')} initial={selectedIds} options={reviewedTours.map(({ id, title, meeting }) => ({ id, title, origin: meetings[meeting] }))} />
      {selected.length > 0 && (
        <section id="comparison" className="section" aria-labelledby="comparison-title">
          <h2 id="comparison-title">Silfra tour details side by side</h2>
          <AffiliateNote />
          <div className="comparison-grid">
            {selected.map((entry) => (
              <div className="comparison-card" key={entry.id}>
                <TourCard entry={entry} variant="compact" />
                <div className="comparison-body">
                  <dl>
                    <div><dt>Activity</dt><dd>{entry.activity === 'dive' ? 'Scuba diving' : 'Snorkeling'}</dd></div>
                    <div><dt>Meeting</dt><dd>{meetings[entry.meeting]}</dd></div>
                    <div><dt>Suit</dt><dd>{suits[entry.suit]}</dd></div>
                    <div><dt>Photos</dt><dd>{photoStatuses[entry.photos]}</dd></div>
                    <div><dt>Duration</dt><dd>{durationLabel(entry.durationMinutes)}</dd></div>
                    <div><dt>Confirm</dt><dd>{entry.confirm}</dd></div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      <div className="section">
        <FaqList items={compareFaqs} heading="Silfra tour comparison FAQ" />
      </div>
      <JsonLd data={structuredData} />
    </div>
  );
}
