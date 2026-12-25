import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { reviewedTours } from '@/lib/catalog';
import { breadcrumbList, schemaGraph, webPage } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';

const title = 'Photo credits';
const description = 'Viator listing photos used on SilfraFissure.org, with links to the source tours.';
const crumbs = [{ href: '/photo-credits', label: 'Photo credits' }];
export const metadata = pageMetadata(title, description, '/photo-credits');

export default function CreditsPage() {
  const structuredData = schemaGraph([
    webPage({ path: '/photo-credits', name: title, description }),
    breadcrumbList('/photo-credits', crumbs),
  ]);

  return (
    <div className="wrap inner-page">
      <Breadcrumbs crumbs={crumbs} />
      <header className="page-intro"><p className="eyebrow">Sources & licensing</p><h1>Photo credits</h1><p>{description}</p></header>
      <ul className="credit-list">
        {reviewedTours.map((tour) => (
          <li key={tour.id}>
            <strong>{tour.title}</strong>
            <p>Tour photo via Viator. <a href={tour.url} target="_blank" rel="sponsored nofollow noopener noreferrer">View the source tour</a></p>
          </li>
        ))}
      </ul>
      <p className="section-detail">The homepage hero and social preview use the DIVE.IS meet-on-location snorkeling listing photo. Tour cards display operator listing photos via the Viator Partner API.</p>
      <JsonLd data={structuredData} />
    </div>
  );
}
