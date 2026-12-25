import Link from 'next/link';
import { CollectionPage } from '@/components/collection-page';
import { privateTours, tourByCode } from '@/lib/catalog';
import { privateFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Private Silfra Snorkeling Tours';
const description = 'Compare private Silfra snorkeling and private Golden Circle tours. Check group pricing, meeting points and whether snorkeling tickets are included.';

export const metadata = { ...pageMetadata(title, description, '/private-tours'), title: { absolute: title } };

export default function PrivateToursPage() {
  return (
    <CollectionPage
      eyebrow="Your group only"
      title="Private Silfra snorkeling tours"
      lead="Private Silfra listings are priced for a group or vehicle, or as a private Golden Circle day. Confirm whether Silfra snorkeling itself is included."
      description={description}
      photo={tourByCode('54996P23')}
      crumbs={[{ href: '/private-tours', label: 'Private tours' }]}
      facts={[
        { label: 'Private listings', value: String(privateTours.length) },
        { label: 'Pricing', value: 'Often per group or vehicle' },
        { label: 'Check first', value: 'Whether snorkeling tickets are included' },
      ]}
      related={[
        { href: '/snorkeling', label: 'Shared snorkeling' },
        { href: '/golden-circle', label: 'Golden Circle combinations' },
        { href: '/prices', label: 'Tour prices' },
        { href: '/requirements', label: 'Requirements' },
      ]}
      tours={privateTours}
      faq={privateFaqs}
      faqHeading="Private Silfra tour FAQ"
      intro={(
        <div>
          <h2>Private Silfra snorkeling and Golden Circle days</h2>
          <p>Adventure Vikings sells a private meet-on-location snorkel for up to 6 people. Two private Golden Circle listings start in Reykjavík. North Escape’s private day excludes Silfra snorkeling tickets.</p>
          <h2>Shared vs private Silfra experience</h2>
          <p>Shared tours cost less per person and follow a set group departure. Private tours keep the trip to your group, but the listing unit and inclusions can differ. Compare shared options on <Link href="/snorkeling">Silfra snorkeling</Link>.</p>
        </div>
      )}
    />
  );
}
