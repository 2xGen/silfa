import Link from 'next/link';
import { CollectionPage } from '@/components/collection-page';
import { sharedSnorkelTours, tourByCode } from '@/lib/catalog';
import { snorkelingFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Snorkeling Tours | Compare Shared Fissure Trips';
const description = 'Compare Silfra snorkeling tours in Iceland. See shared listings with self-drive meetings, Reykjavík transfers, drysuits, wetsuits and underwater photos.';

export const metadata = { ...pageMetadata(title, description, '/snorkeling'), title: { absolute: title } };

export default function SnorkelingPage() {
  return (
    <CollectionPage
      eyebrow="Thingvellir National Park"
      title="Silfra snorkeling"
      lead="Compare dedicated shared Silfra snorkeling tours in Iceland. Some listings include Reykjavík transfers and underwater photos."
      description={description}
      photo={tourByCode('39217P7')}
      crumbs={[{ href: '/snorkeling', label: 'Silfra snorkeling' }]}
      facts={[
        { label: 'Shared snorkeling listings', value: String(sharedSnorkelTours.length) },
        { label: 'Meeting options', value: 'Self-drive or Reykjavík pickup' },
        { label: 'Typical Silfra time', value: 'About 2.5 to 3 hours on location' },
      ]}
      related={[
        { href: '/self-drive', label: 'Self-drive snorkeling' },
        { href: '/from/reykjavik', label: 'Snorkeling from Reykjavík' },
        { href: '/drysuit-vs-wetsuit', label: 'Drysuit vs wetsuit' },
        { href: '/requirements', label: 'Requirements' },
        { href: '/prices', label: 'Silfra snorkeling cost' },
      ]}
      tours={sharedSnorkelTours}
      faq={snorkelingFaqs}
      faqHeading="Silfra snorkeling FAQ"
      intro={(
        <div>
          <h2>Shared Silfra snorkeling tours</h2>
          <p>These dedicated shared snorkeling tours take place at Silfra fissure in Thingvellir National Park. Combination days, private groups and scuba trips are listed separately so you can compare like with like.</p>
          <h2>Self-drive or Reykjavík pickup snorkeling</h2>
          <p>Meet-on-location tours expect you to reach Silfra yourself. Pickup tours collect guests in Reykjavík. Suit type, photo inclusion and starting price still differ inside each group.</p>
          <p className="inline-links"><Link href="/self-drive">Self-drive snorkeling</Link><Link href="/from/reykjavik">From Reykjavík</Link><Link href="/private-tours">Private snorkeling</Link><Link href="/combo-tours">Combination tours</Link></p>
        </div>
      )}
    />
  );
}
