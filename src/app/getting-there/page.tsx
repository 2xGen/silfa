import Link from 'next/link';
import { GuideShell } from '@/components/guide-shell';
import { tourByCode } from '@/lib/catalog';
import { gettingThereFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'How to Get to Silfra | Self-Drive & Reykjavík Pickup';
const description = 'How to get to Silfra fissure in Thingvellir National Park by self-drive meeting or Reykjavík pickup tour.';

export const metadata = { ...pageMetadata(title, description, '/getting-there'), title: { absolute: title } };

export default function GettingTherePage() {
  return (
    <GuideShell
      eyebrow="Thingvellir National Park"
      title="How to get to Silfra"
      lead="Silfra is inside Thingvellir National Park. Current tours either meet at the fissure or collect guests in Reykjavík."
      description={description}
      photo={tourByCode('50287P18')}
      crumbs={[{ href: '/getting-there', label: 'How to get to Silfra' }]}
      related={[
        { href: '/self-drive', label: 'Self-drive tours' },
        { href: '/from/reykjavik', label: 'From Reykjavík' },
        { href: '/tours', label: 'All tours' },
        { href: '/best-time-to-visit', label: 'Best time to snorkel Silfra' },
      ]}
      faq={gettingThereFaqs}
      faqHeading="Getting to Silfra FAQ"
    >
      <div>
        <h2>Self-drive meeting at Silfra</h2>
        <p>Meet-on-location operators commonly tell guests to park at Thingvellir P5 and walk to the smaller car park with the snorkel and dive vans. DIVE.IS describes turning onto road 361 after entering the park and meeting near the Silfra car park. Arrive early: several listings ask for 10 to 20 minutes before the start time.</p>
      </div>
      <div>
        <h2>Reykjavík pickup to Silfra</h2>
        <p>Pickup tours collect guests in Reykjavík and return them after the activity. Adventure Vikings describes the drive from Reykjavík accommodation to Silfra as about 45 minutes. Golden Circle combinations also start in the capital.</p>
      </div>
      <div>
        <h2>Silfra parking and entrance fees</h2>
        <p>Several self-drive listings exclude Thingvellir parking fees. Some snorkeling listings include the Silfra entrance fee. Check the exclusions on the tour you book.</p>
        <p className="inline-links"><Link href="/self-drive">Self-drive snorkeling</Link><Link href="/from/reykjavik">Reykjavík pickup tours</Link></p>
      </div>
    </GuideShell>
  );
}
