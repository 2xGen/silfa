import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PlannerCallout } from '@/components/chrome';
import { EmptyCatalog } from '@/components/empty-catalog';
import { FaqList } from '@/components/faq-list';
import { JsonLd } from '@/components/json-ld';
import { PlannerForm } from '@/components/planner-form';
import { TourCollection } from '@/components/tour-card';
import { featuredTours, tourByCode } from '@/lib/catalog';
import { homeFaqs } from '@/lib/faqs';
import { schemaGraph, webPage } from '@/lib/schema';
import { origin, pageMetadata } from '@/lib/site';

const title = 'Silfra Fissure, Iceland – Snorkeling, Diving & Trip Planner';
const description = 'Plan a Silfra fissure trip in Thingvellir National Park. Compare snorkeling, diving, self-drive tours, Reykjavík pickup and Golden Circle combinations.';

export const metadata = {
  ...pageMetadata(title, description, '/'),
  title: { absolute: title },
};

const adventures = [
  { href: '/snorkeling', code: '39217P7', kicker: 'Snorkeling tours', title: 'Silfra snorkeling', text: 'Compare shared snorkeling tours, including self-drive meetings, Reykjavík pickup and listings with underwater photos.' },
  { href: '/diving', code: '39217P5', kicker: 'Certified divers', title: 'Silfra diving', text: 'Compare scuba tours, required certifications, equipment and whether pickup from Reykjavík is included.' },
  { href: '/golden-circle', code: '50287P21', kicker: 'Full-day combination', title: 'Golden Circle and Silfra', text: 'Compare shared and private Golden Circle days that include or stop at Silfra snorkeling.' },
];

const decisions = [
  { href: '/self-drive', title: 'Self-drive', note: 'Meet the operator at Thingvellir.' },
  { href: '/from/reykjavik', title: 'From Reykjavík', note: 'Tours with pickup and return.' },
  { href: '/drysuit-vs-wetsuit', title: 'Drysuit vs wetsuit', note: 'Compare suit options on real listings.' },
  { href: '/private-tours', title: 'Private tours', note: 'Group-only snorkeling and Golden Circle days.' },
];

const guides = [
  { href: '/tours', label: 'Silfra fissure tours' },
  { href: '/combo-tours', label: 'Silfra combination tours' },
  { href: '/requirements', label: 'Silfra snorkeling requirements' },
  { href: '/prices', label: 'Silfra snorkeling cost' },
  { href: '/getting-there', label: 'How to get to Silfra' },
  { href: '/best-time-to-visit', label: 'Best time to snorkel Silfra' },
];

export default function HomePage() {
  const hero = tourByCode('39217P7');
  const notePhoto = tourByCode('50287P18');
  const splitPhoto = tourByCode('54996P4');
  const structuredData = schemaGraph([
    webPage({ path: '/', name: title, description }),
    {
      '@type': 'TouristAttraction',
      '@id': `${origin}/#silfra`,
      name: 'Silfra fissure',
      description: 'Silfra is a glacial fissure in Thingvellir National Park, Iceland, between the North American and Eurasian tectonic plates.',
      touristType: ['Snorkelers', 'Scuba divers'],
      isAccessibleForFree: false,
    },
  ]);
  return (
    <>
      <section className="hero">
        {hero?.listingPhoto && <Image src={hero.listingPhoto} alt={`Listing photo for ${hero.title}`} fill priority sizes="100vw" />}
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-location">Iceland · Thingvellir National Park</p>
            <h1>Silfra fissure</h1>
            <p className="hero-summary">Snorkel or dive in the glacial water between the North American and Eurasian tectonic plates. Compare independent Silfra tours by activity, meeting point, suit, photos and price.</p>
            <div className="hero-actions">
              <Link href="/plan" className="button button-sand">Plan my trip <ArrowRight size={17} /></Link>
              <Link href="/tours" className="hero-link">Explore Silfra tours <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
        {hero && <p className="wrap hero-caption"><span /> Tour photo via Viator · <a href={hero.url} target="_blank" rel="sponsored nofollow noopener noreferrer">Source tour</a></p>}
      </section>

      <div className="wrap">
        <div className="planning-desk">
          <PlannerForm home />
          <aside className="planning-note">
            {notePhoto?.listingPhoto && <div className="planning-note-photo"><Image src={notePhoto.listingPhoto} alt={`Listing photo for ${notePhoto.title}`} fill sizes="(max-width: 760px) 40vw, 280px" /></div>}
            <div className="planning-note-body">
              <h2>Snorkel, dive, or combine Silfra with a longer day</h2>
              <p>The main choices are snorkeling versus diving, self-drive versus Reykjavík pickup, and a standalone activity versus a combination tour.</p>
              <Link href="/compare">Compare Silfra tours <ArrowRight size={15} /></Link>
            </div>
          </aside>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Choose your Silfra experience</h2>
              <p>Start with the activity that matches your certification, then compare meeting points and included extras.</p>
            </div>
          </div>
          <div className="guide-grid">
            {adventures.map((item) => {
              const photo = tourByCode(item.code);
              return (
                <div className="guide-stack" key={item.href}>
                  <Link className="guide-card" href={item.href}>
                    {photo?.listingPhoto && <Image src={photo.listingPhoto} alt={`Listing photo for ${photo.title}`} fill sizes="(max-width: 760px) 100vw, 360px" />}
                    <div className="guide-card-info"><p>{item.kicker}</p><h3>{item.title}</h3></div>
                    <span className="guide-arrow"><ArrowRight size={18} /></span>
                  </Link>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="base-section">
        <div className="wrap base-layout">
          <div>
            <h2>How do you want to visit Silfra?</h2>
            <p className="section-detail">Silfra trips usually start with a self-drive meeting at Thingvellir or a pickup from Reykjavík. Suit type, privacy and combination stops come next.</p>
            <Link className="text-link" href="/getting-there">How to get to Silfra <ArrowRight size={16} /></Link>
            <ul className="guide-link-list">
              {guides.map((item) => <li key={item.href}><Link href={item.href}>{item.label} <ArrowRight size={15} /></Link></li>)}
            </ul>
          </div>
          <div className="departure-list">
            {decisions.map((item) => (
              <Link className="departure-link" href={item.href} key={item.href}>
                <span className="departure-icon"><MapPin size={16} /></span>
                <span><strong>{item.title}</strong><small>{item.note}</small></span>
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Popular Silfra tours</h2>
              <p>These listings currently have the most Viator reviews among the Silfra products on this site.</p>
            </div>
            <Link className="text-link section-link" href="/tours">Explore all tours <ArrowRight size={16} /></Link>
          </div>
          {featuredTours.length ? <TourCollection entries={featuredTours} /> : <EmptyCatalog title="Tour listings are being prepared" />}
        </div>
      </section>

      <section className="section">
        <div className="wrap home-split">
          <div>
            <p className="eyebrow">Snorkeling vs diving</p>
            <h2>Silfra snorkeling vs diving</h2>
            <p className="section-detail">Snorkeling is the usual first choice. Diving is a separate product with certification and drysuit-experience rules.</p>
            <div className="decision-grid">
              <article className="decision-card">
                <h3>Snorkeling</h3>
                <ul>
                  <li>No scuba certification on the current snorkeling listings.</li>
                  <li>Shared tours often last about 2.5 to 3 hours if you meet at Silfra.</li>
                  <li>Compare drysuit, wetsuit, photos and pickup options.</li>
                </ul>
              </article>
              <article className="decision-card">
                <h3>Diving</h3>
                <ul>
                  <li>Current listings require scuba certification and recent drysuit experience.</li>
                  <li>Starting prices are higher than shared snorkeling.</li>
                  <li>Compare meet-on-location and Reykjavík pickup dives.</li>
                </ul>
              </article>
            </div>
            <p className="inline-links"><Link href="/snorkeling">Silfra snorkeling</Link><Link href="/diving">Silfra diving</Link></p>
          </div>
          {splitPhoto?.listingPhoto && <div className="compare-split-photo home-split-photo"><Image src={splitPhoto.listingPhoto} alt={`Listing photo for ${splitPhoto.title}`} fill sizes="(max-width: 760px) 100vw, 520px" /></div>}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <FaqList items={homeFaqs} heading="Silfra fissure FAQ" />
        </div>
      </section>

      <section className="section closing-section">
        <div className="wrap">
          <PlannerCallout
            title="Your Silfra trip starts here"
            note="Choose snorkeling or diving, then match meeting point, suit, privacy, photos and budget."
            action="Plan my trip"
          />
        </div>
      </section>
      <JsonLd data={structuredData} />
    </>
  );
}
