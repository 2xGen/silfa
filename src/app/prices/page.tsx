import Link from 'next/link';
import { GuideShell } from '@/components/guide-shell';
import { formatPrice, meetings, priceCheckedAt, reviewedTours, tourByCode } from '@/lib/catalog';
import { pricesFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Snorkeling Cost & Tour Prices';
const description = 'See current Silfra snorkeling, diving and combination tour starting prices, converted to US dollars from dated Viator listings.';

export const metadata = { ...pageMetadata(title, description, '/prices'), title: { absolute: title } };

export default function PricesPage() {
  const priced = [...reviewedTours.filter((tour) => tour.price)].sort((a, b) => (a.price?.amount ?? 0) - (b.price?.amount ?? 0));
  return (
    <GuideShell
      eyebrow="Trip costs"
      title="Silfra snorkeling cost"
      lead="Silfra snorkeling cost depends on the operator, meeting point and whether the tour is shared or private. Starting prices below are dated Viator amounts converted to US dollars with Viator’s exchange rates. They are not checkout quotes."
      description={description}
      photo={tourByCode('39217P7')}
      crumbs={[{ href: '/prices', label: 'Silfra snorkeling cost' }]}
      related={[
        { href: '/snorkeling', label: 'Silfra snorkeling' },
        { href: '/diving', label: 'Silfra diving' },
        { href: '/tours', label: 'All tours' },
        { href: '/private-tours', label: 'Private tours' },
      ]}
      faq={pricesFaqs}
      faqHeading="Silfra tour price FAQ"
    >
      <div>
        <h2>Current Silfra snorkeling and diving starting prices</h2>
        {priceCheckedAt && <p className="small-note">Starting prices checked {priceCheckedAt}.</p>}
        {priced.length ? (
          <div className="station-table-wrap">
            <table className="station-table">
              <thead><tr><th>Tour</th><th>Meeting</th><th>Starting price</th></tr></thead>
              <tbody>{priced.map((tour) => <tr key={tour.id}><th>{tour.title}</th><td>{meetings[tour.meeting]}</td><td>{formatPrice(tour.price)}</td></tr>)}</tbody>
            </table>
          </div>
        ) : <p>No reviewed starting prices are published yet.</p>}
        <p>Private and vehicle-priced tours are shown with their listing unit. Parking fees, lunch and optional photos can add to the total.</p>
        <h2>What can change the total Silfra tour cost</h2>
        <p>Self-drive listings may exclude Thingvellir parking. Some tours sell underwater photos separately. Combination days and private groups usually cost more than a shared Silfra-only snorkel.</p>
        <p className="inline-links"><Link href="/snorkeling">Compare snorkeling tours</Link><Link href="/diving">Compare diving tours</Link></p>
      </div>
    </GuideShell>
  );
}
