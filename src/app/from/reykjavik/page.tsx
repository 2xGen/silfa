import Link from 'next/link';
import { CollectionPage } from '@/components/collection-page';
import { reykjavikSnorkelTours, tourByCode } from '@/lib/catalog';
import { reykjavikFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Snorkeling from Reykjavik | Pickup Tours';
const description = 'Compare Silfra snorkeling tours from Reykjavík, including shared pickups, Golden Circle combinations and optional transfers.';

export const metadata = { ...pageMetadata(title, description, '/from/reykjavik'), title: { absolute: title } };

export default function ReykjavikPage() {
  return (
    <CollectionPage
      eyebrow="Pickup from the capital"
      title="Silfra snorkeling from Reykjavik"
      lead="These Silfra snorkeling tours include Reykjavík pickup, or offer it as an option. Adventure Vikings describes the drive from Reykjavík accommodation to Silfra as about 45 minutes."
      description={description}
      photo={tourByCode('5590AAITB')}
      crumbs={[{ href: '/snorkeling', label: 'Silfra snorkeling' }, { href: '/from/reykjavik', label: 'From Reykjavík' }]}
      facts={[
        { label: 'Pickup listings', value: String(reykjavikSnorkelTours.length) },
        { label: 'Drive from Reykjavík', value: 'About 45 minutes on one listing' },
        { label: 'Also compare', value: 'Golden Circle combinations' },
      ]}
      related={[
        { href: '/self-drive', label: 'Self-drive snorkeling' },
        { href: '/golden-circle', label: 'Golden Circle combinations' },
        { href: '/getting-there', label: 'How to get to Silfra' },
        { href: '/snorkeling', label: 'All shared snorkeling' },
      ]}
      tours={reykjavikSnorkelTours}
      faq={reykjavikFaqs}
      faqHeading="Silfra from Reykjavík FAQ"
      intro={(
        <div>
          <h2>Reykjavík pickup snorkeling tours</h2>
          <p>Pickup tours usually last longer than meet-on-location trips because they include the drive. Confirm the exact pickup area on the listing.</p>
          <h2>Silfra day trips from Reykjavík</h2>
          <p>Some of these listings are Silfra-only snorkels. Others combine Silfra with a longer Iceland day. If you already have a car, compare <Link href="/self-drive">self-drive Silfra snorkeling</Link> as well.</p>
        </div>
      )}
    />
  );
}
