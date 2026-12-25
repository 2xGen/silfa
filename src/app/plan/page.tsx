import { Compass } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { FaqList } from '@/components/faq-list';
import { JsonLd } from '@/components/json-ld';
import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import { PlannerForm } from '@/components/planner-form';
import { reviewedTours } from '@/lib/catalog';
import { planFaqs } from '@/lib/faqs';
import { activities, budgets, meetings, pickTours, privacies, readPreferences, type Query } from '@/lib/planner';
import { breadcrumbList, schemaGraph, webPage } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Trip Planner';
const description = 'Plan a Silfra trip by snorkeling or diving, self-drive or Reykjavík pickup, shared or private tours, and budget.';
const crumbs = [{ href: '/plan', label: 'Silfra trip planner' }];

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }) {
  return { ...pageMetadata(title, description, '/plan', Object.keys(await searchParams).length > 0), title: { absolute: title } };
}

export default async function PlanPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const submitted = ['activity', 'meeting', 'privacy', 'budget'].some((key) => key in query);
  const preferences = readPreferences(query);
  const result = pickTours(reviewedTours, preferences);
  const groups = [
    { title: 'Matching tours', entries: result.exact, note: 'These listings match the choices you submitted.' },
    { title: 'Price to confirm', entries: result.unknownPrice, note: 'These tours match your other choices. A current per-person USD price is not listed, or the tour is priced per group or vehicle.' },
    { title: 'Closest starting prices', entries: result.closestBudget, note: 'No listing matched that budget band. These are the closest priced tours for the same activity and meeting choices.' },
  ].filter((group) => group.entries.length);
  const structuredData = schemaGraph([
    webPage({ path: '/plan', name: title, description }),
    breadcrumbList('/plan', crumbs),
  ]);

  return (
    <div className="wrap inner-page">
      <Breadcrumbs crumbs={crumbs} />
      <header className="page-intro"><p className="eyebrow"><Compass size={18} /> Personal trip planner</p><h1>{title}</h1><p>{description}</p></header>
      <PlannerForm value={preferences} />
      {submitted && (
        <section className="section" id="results" aria-labelledby="results-title">
          <p className="eyebrow">Your shortlist</p>
          <h2 id="results-title">Silfra trips for your plans</h2>
          <ul className="pill-list">
            <li>{activities[preferences.activity]}</li>
            <li>{meetings[preferences.meeting]}</li>
            <li>{privacies[preferences.privacy]}</li>
            <li>{preferences.budget === 'any' ? 'Flexible budget' : budgets[preferences.budget]}</li>
          </ul>
          <AffiliateNote />
          {groups.length ? groups.map((group) => (
            <div className="result-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.note}</p>
              <TourCollection entries={group.entries} variant="horizontal" />
            </div>
          )) : <EmptyCatalog title="No tours match those choices" />}
        </section>
      )}
      <div className="section">
        <FaqList items={planFaqs} heading="Silfra trip planner FAQ" />
      </div>
      <JsonLd data={structuredData} />
    </div>
  );
}
