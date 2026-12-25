import Link from 'next/link';
import { GuideShell } from '@/components/guide-shell';
import { tourByCode } from '@/lib/catalog';
import { bestTimeFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Best Time to Snorkel Silfra | Dates, Winter & Planning';
const description = 'What current Silfra listings say about timing, winter diving conditions and planning a snorkeling or diving day.';

export const metadata = { ...pageMetadata(title, description, '/best-time-to-visit'), title: { absolute: title } };

export default function BestTimePage() {
  return (
    <GuideShell
      eyebrow="Planning notes"
      title="Best time to snorkel Silfra"
      lead="Current operator listings sell Silfra snorkeling as a dated activity rather than a single peak month. Choose a departure that fits your Iceland itinerary, then confirm weather and meeting times on the listing."
      description={description}
      photo={tourByCode('54996P15')}
      crumbs={[{ href: '/best-time-to-visit', label: 'Best time to snorkel Silfra' }]}
      related={[
        { href: '/snorkeling', label: 'Silfra snorkeling' },
        { href: '/diving', label: 'Silfra diving' },
        { href: '/getting-there', label: 'How to get to Silfra' },
        { href: '/requirements', label: 'Requirements' },
      ]}
      faq={bestTimeFaqs}
      faqHeading="Best time to snorkel Silfra FAQ"
    >
      <div>
        <h2>What Silfra listings confirm about timing</h2>
        <p>Adventure Vikings describes Silfra as a glacially flooded fissure and says guests spend around 30–40 minutes in the water. That cold-water format is part of the activity in every season covered by the current listings.</p>
        <p>Arctic Adventures notes that winter dive departures may be reduced to one dive if the temperature falls below 0°C. Self-drive listings also warn guests to stick to main roads in winter.</p>
        <p>This site does not publish a single “best month” because the current operator data does not establish one. Compare available dates on the tour you choose.</p>
      </div>
      <div>
        <h2>Planning a Silfra snorkeling or diving day</h2>
        <p>Book a dated departure, then confirm the meeting time, suit fitting and weather notes on the listing. Self-drive guests should also check <Link href="/getting-there">how to get to Silfra</Link> and winter road advice.</p>
        <p className="inline-links"><Link href="/snorkeling">Silfra snorkeling tours</Link><Link href="/diving">Silfra diving tours</Link></p>
      </div>
    </GuideShell>
  );
}
