import Link from 'next/link';
import { CollectionPage } from '@/components/collection-page';
import { goldenCircleTours, tourByCode } from '@/lib/catalog';
import { goldenCircleFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Golden Circle and Silfra Snorkeling Tours';
const description = 'Compare Golden Circle and Silfra snorkeling combinations from Reykjavík, including shared and private tours.';

export const metadata = { ...pageMetadata(title, description, '/golden-circle'), title: { absolute: title } };

export default function GoldenCirclePage() {
  return (
    <CollectionPage
      eyebrow="Full-day combination"
      title="Golden Circle and Silfra snorkeling"
      lead="Compare Golden Circle tours that visit or stop at Silfra. Two current combinations are private. One private listing excludes Silfra snorkeling tickets, so check what the price actually includes."
      description={description}
      photo={tourByCode('50287P21')}
      crumbs={[{ href: '/golden-circle', label: 'Golden Circle and Silfra' }]}
      facts={[
        { label: 'Golden Circle listings', value: String(goldenCircleTours.length) },
        { label: 'Departure', value: 'Reykjavík' },
        { label: 'Formats', value: 'Shared and private' },
      ]}
      related={[
        { href: '/combo-tours', label: 'All combination tours' },
        { href: '/private-tours', label: 'Private tours' },
        { href: '/from/reykjavik', label: 'From Reykjavík' },
        { href: '/snorkeling', label: 'Silfra-only snorkeling' },
      ]}
      tours={goldenCircleTours}
      faq={goldenCircleFaqs}
      faqHeading="Golden Circle and Silfra FAQ"
      intro={(
        <div>
          <h2>Shared and private Golden Circle days</h2>
          <p>Troll Expeditions sells a shared Golden Circle day with Silfra snorkeling and free photos. Varen includes the Silfra snorkeling tour in the private price. North Escape’s private Golden Circle itinerary lists Silfra snorkeling tickets as excluded.</p>
          <h2>Golden Circle Silfra tours from Reykjavík</h2>
          <p>These combinations start in the capital and last longer than a Silfra-only snorkel. If you only want the fissure, compare <Link href="/snorkeling">Silfra snorkeling</Link> or <Link href="/from/reykjavik">pickup tours from Reykjavík</Link>.</p>
        </div>
      )}
    />
  );
}
