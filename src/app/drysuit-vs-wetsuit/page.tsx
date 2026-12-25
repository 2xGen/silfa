import Link from 'next/link';
import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { GuideShell } from '@/components/guide-shell';
import { drysuitTours, tourByCode, wetsuitTours } from '@/lib/catalog';
import { suitFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Drysuit vs Wetsuit Snorkeling';
const description = 'Compare Silfra drysuit and wetsuit snorkeling using current operator listings, including dedicated Adventure Vikings tours.';

export const metadata = { ...pageMetadata(title, description, '/drysuit-vs-wetsuit'), title: { absolute: title } };

export default function SuitPage() {
  const dedicatedDry = drysuitTours.filter((tour) => tour.suit === 'drysuit');
  const dedicatedWet = wetsuitTours.filter((tour) => tour.suit === 'wetsuit');
  return (
    <GuideShell
      eyebrow="Decision guide"
      title="Silfra drysuit vs wetsuit snorkeling"
      lead="Some operators sell dedicated Silfra drysuit or wetsuit tours. Others include a drysuit as standard, or let a private group choose a wetsuit or dry suit."
      description={description}
      photo={tourByCode('54996P16')}
      crumbs={[{ href: '/drysuit-vs-wetsuit', label: 'Drysuit vs wetsuit' }]}
      related={[
        { href: '/snorkeling', label: 'Silfra snorkeling' },
        { href: '/requirements', label: 'Requirements' },
        { href: '/prices', label: 'Tour prices' },
        { href: '/diving', label: 'Silfra diving' },
      ]}
      faq={suitFaqs}
      faqHeading="Silfra drysuit vs wetsuit FAQ"
      fullWidth={(
        <>
          <section>
            <h2>Dedicated Silfra drysuit listings</h2>
            <AffiliateNote />
            <TourCollection entries={dedicatedDry} variant="horizontal" />
          </section>
          <section>
            <h2>Dedicated Silfra wetsuit listings</h2>
            <TourCollection entries={dedicatedWet} variant="horizontal" />
          </section>
        </>
      )}
    >
      <div>
        <h2>What Silfra snorkeling listings say about suits</h2>
        <p>Most shared snorkeling operators on this site include a drysuit, thermal undersuit, hood and gloves. Adventure Vikings is the operator that currently sells separate wetsuit and drysuit snorkeling tours, both from Reykjavík and as meet-on-location trips.</p>
        <p>Wetsuit listings ask guests to bring a swimsuit and towel. Drysuit listings describe a suit worn over clothing, often with a tight neck seal. Adventure Vikings notes that a drysuit has a small chance of leaking and recommends a change of clothes.</p>
        <p>Private Adventure Vikings combinations list “wetsuit or dry suit,” so the suit is chosen with the operator rather than fixed in the listing title.</p>
        <p className="inline-links"><Link href="/snorkeling">Compare shared snorkeling</Link><Link href="/tours">Filter tours by suit</Link></p>
      </div>
    </GuideShell>
  );
}
