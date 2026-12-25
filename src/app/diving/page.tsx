import Link from 'next/link';
import { CollectionPage } from '@/components/collection-page';
import { diveTours, tourByCode } from '@/lib/catalog';
import { divingFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Diving | Compare Scuba Tours Between Continents';
const description = 'Compare Silfra scuba diving tours. Check required certifications, drysuit experience, equipment, Thingvellir meeting points and Reykjavík pickup.';

export const metadata = { ...pageMetadata(title, description, '/diving'), title: { absolute: title } };

export default function DivingPage() {
  return (
    <CollectionPage
      eyebrow="Certified divers"
      title="Silfra diving"
      lead="Compare Silfra scuba diving tours between the tectonic plates. Check required certifications, equipment, pickup and dive itineraries before you book."
      description={description}
      photo={tourByCode('39217P5')}
      crumbs={[{ href: '/diving', label: 'Silfra diving' }]}
      facts={[
        { label: 'Diving listings', value: String(diveTours.length) },
        { label: 'Certification', value: 'Required on current listings' },
        { label: 'Meeting options', value: 'Thingvellir or Reykjavík pickup' },
      ]}
      related={[
        { href: '/snorkeling', label: 'Silfra snorkeling' },
        { href: '/requirements', label: 'Diving requirements' },
        { href: '/getting-there', label: 'How to get to Silfra' },
        { href: '/prices', label: 'Tour prices' },
      ]}
      tours={diveTours}
      faq={divingFaqs}
      faqHeading="Silfra diving FAQ"
      intro={(
        <div>
          <h2>Silfra scuba diving tours</h2>
          <p>DIVE.IS requires PADI Open Water or equivalent plus recent drysuit diving proof. Arctic Adventures requires previous drysuit diving experience, shown by a certification card or a logbook with at least 10 drysuit dives. Confirm the exact documents on the listing you choose.</p>
          <h2>Meet at Thingvellir or dive Silfra from Reykjavík</h2>
          <p>Current scuba listings include meet-on-location dives and Reykjavík pickup. Diving is a separate product from snorkeling and has higher starting prices.</p>
          <p className="inline-links"><Link href="/requirements">Silfra diving requirements</Link><Link href="/snorkeling">Silfra snorkeling instead</Link></p>
        </div>
      )}
    />
  );
}
