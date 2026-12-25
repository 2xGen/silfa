import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { JsonLd } from '@/components/json-ld';
import { affiliateDisclaimer } from '@/lib/disclosure';
import { breadcrumbList, schemaGraph, webPage } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';

const title = 'About this independent Silfra planner';
const description = 'How SilfraFissure.org researches and compares Silfra trips, who runs the tours and how affiliate links work.';
const crumbs = [{ href: '/about', label: 'About' }];
export const metadata = { ...pageMetadata(title, description, '/about'), title: { absolute: title } };

export default function AboutPage() {
  const structuredData = schemaGraph([
    webPage({ path: '/about', name: title, description, type: 'AboutPage' }),
    breadcrumbList('/about', crumbs),
  ]);

  return (
    <div className="wrap inner-page">
      <Breadcrumbs crumbs={crumbs} />
      <header className="page-intro"><p className="eyebrow">About & disclosure</p><h1>An independent Silfra trip planner</h1><p>{description}</p></header>
      <div className="guide-prose narrow">
        <div>
          <h2>Independence</h2>
          <p>{affiliateDisclaimer}</p>
          <p>We compare snorkeling, diving, meeting points, suits, privacy and combination tours so you can choose a trip that fits. SilfraFissure.org is not affiliated with Thingvellir National Park.</p>
        </div>
        <div>
          <h2>Affiliate partnerships</h2>
          <p>Some links on this site take you to Viator to book with a tour operator. Those booking links may include affiliate attribution. If you book through them, we may earn a commission at no extra cost to you.</p>
        </div>
        <div>
          <h2>How we select and compare Silfra tours</h2>
          <p>We list reviewed experiences that actually snorkel or dive at Silfra. Attraction-page listings that only mention Silfra, view it from a distance, or sell unrelated transport or audio guides are excluded. Suit type, photo inclusion, pickup and certification rules are shown only when a listing confirms them. Ratings and review counts, when shown, are reported by Viator for that product.</p>
        </div>
        <div><h2>Photography</h2><p>Tour cards and guide pages use listing photos from the Viator Partner API. Each photo is labeled “Tour photo via Viator” and linked to the source tour. See our <Link href="/photo-credits">photo credits</Link>.</p></div>
      </div>
      <JsonLd data={structuredData} />
    </div>
  );
}
