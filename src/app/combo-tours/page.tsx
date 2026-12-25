import Link from 'next/link';
import { CollectionPage } from '@/components/collection-page';
import { comboTours, tourByCode } from '@/lib/catalog';
import { comboFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Combination Tours | Lava Tunnel, Sky Lagoon & More';
const description = 'Compare Silfra combination tours, including Golden Circle, lava tunnel, Sky Lagoon and FlyOver Iceland itineraries.';

export const metadata = { ...pageMetadata(title, description, '/combo-tours'), title: { absolute: title } };

export default function ComboToursPage() {
  return (
    <CollectionPage
      eyebrow="More than the fissure"
      title="Silfra combination tours"
      lead="These Silfra combination tours pair snorkeling with another Iceland experience, such as the Golden Circle, a lava tunnel, Sky Lagoon or FlyOver Iceland."
      description={description}
      photo={tourByCode('5590LAVA')}
      crumbs={[{ href: '/combo-tours', label: 'Combination tours' }]}
      facts={[
        { label: 'Combination listings', value: String(comboTours.length) },
        { label: 'Typical extras', value: 'Golden Circle, lava tunnel, lagoon or FlyOver' },
        { label: 'Meeting options', value: 'Self-drive, pickup or optional transfer' },
      ]}
      related={[
        { href: '/golden-circle', label: 'Golden Circle combinations' },
        { href: '/snorkeling', label: 'Standalone snorkeling' },
        { href: '/prices', label: 'Tour prices' },
        { href: '/private-tours', label: 'Private tours' },
      ]}
      tours={comboTours}
      faq={comboFaqs}
      faqHeading="Silfra combination tour FAQ"
      intro={(
        <div>
          <h2>Silfra plus Golden Circle, lava tunnel, Sky Lagoon or FlyOver</h2>
          <p>Combination tours usually last longer and cost more than a Silfra-only snorkel. Confirm which extras are included and whether you need your own transport between stops.</p>
          <h2>Standalone Silfra snorkeling or a combination day</h2>
          <p>If you only want the fissure, start with <Link href="/snorkeling">Silfra snorkeling</Link>. If you want a full Golden Circle day, open <Link href="/golden-circle">Golden Circle and Silfra snorkeling</Link>.</p>
        </div>
      )}
    />
  );
}
