import Link from 'next/link';
import { CollectionPage } from '@/components/collection-page';
import { selfDriveSnorkelTours, tourByCode } from '@/lib/catalog';
import { selfDriveFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Snorkeling Self Drive | Meet-on-Location Tours';
const description = 'Compare self-drive Silfra snorkeling tours that meet at Thingvellir. See suit type, photos, duration and starting prices.';

export const metadata = { ...pageMetadata(title, description, '/self-drive'), title: { absolute: title } };

export default function SelfDrivePage() {
  return (
    <CollectionPage
      eyebrow="Meet at Silfra"
      title="Silfra snorkeling self drive"
      lead="These self-drive Silfra snorkeling tours expect you to reach Thingvellir yourself. Most operators ask guests to park at P5 and walk to the Silfra meeting area."
      description={description}
      photo={tourByCode('50287P18')}
      crumbs={[{ href: '/snorkeling', label: 'Silfra snorkeling' }, { href: '/self-drive', label: 'Self-drive' }]}
      facts={[
        { label: 'Self-drive listings', value: String(selfDriveSnorkelTours.length) },
        { label: 'Meeting point', value: 'Thingvellir / Silfra' },
        { label: 'Transport', value: 'You arrange the drive' },
      ]}
      related={[
        { href: '/from/reykjavik', label: 'From Reykjavík' },
        { href: '/getting-there', label: 'How to get to Silfra' },
        { href: '/snorkeling', label: 'All shared snorkeling' },
        { href: '/prices', label: 'Tour prices' },
      ]}
      tours={selfDriveSnorkelTours}
      faq={selfDriveFaqs}
      faqHeading="Self-drive Silfra snorkeling FAQ"
      intro={(
        <div>
          <h2>Meet-on-location Silfra snorkeling</h2>
          <p>Self-drive tours are usually shorter because they do not include the Reykjavík transfer. Confirm parking, arrival time and whether underwater photos are included.</p>
          <h2>Parking at Thingvellir P5</h2>
          <p>Several self-drive listings exclude Thingvellir parking fees. Arrive early: operators often ask guests to be at the meeting area 10 to 20 minutes before the start time.</p>
          <p className="inline-links"><Link href="/getting-there">How to get to Silfra</Link><Link href="/from/reykjavik">Need Reykjavík pickup?</Link></p>
        </div>
      )}
    />
  );
}
