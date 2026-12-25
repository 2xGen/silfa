import Link from 'next/link';
import { GuideShell } from '@/components/guide-shell';
import { tourByCode } from '@/lib/catalog';
import { requirementsFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/site';

const title = 'Silfra Snorkeling Requirements';
const description = 'Silfra snorkeling and diving requirements from current operator listings: swimming, age, height, weight, medical forms and dive certification.';

export const metadata = { ...pageMetadata(title, description, '/requirements'), title: { absolute: title } };

export default function RequirementsPage() {
  return (
    <GuideShell
      eyebrow="Before you book"
      title="Silfra snorkeling requirements"
      lead="Silfra snorkeling and diving requirements differ by operator. Use the listing you plan to book as the final source, and treat the notes below as a comparison of current published rules."
      description={description}
      photo={tourByCode('5590P56')}
      crumbs={[{ href: '/requirements', label: 'Requirements' }]}
      related={[
        { href: '/snorkeling', label: 'Silfra snorkeling' },
        { href: '/diving', label: 'Silfra diving' },
        { href: '/drysuit-vs-wetsuit', label: 'Drysuit vs wetsuit' },
        { href: '/getting-there', label: 'How to get to Silfra' },
      ]}
      faq={requirementsFaqs}
      faqHeading="Silfra requirements FAQ"
    >
      <div>
        <h2>Common Silfra snorkeling rules on current listings</h2>
        <ul className="check-list">
          <li>Guests must be able to swim and feel comfortable in water.</li>
          <li>Several operators require participants to understand English safety instructions.</li>
          <li>A medical form is required on multiple listings. Some operators ask for a doctor’s signature from a stated age.</li>
          <li>Pregnant travelers are listed as unable to snorkel on several products.</li>
          <li>Glasses usually cannot be worn under the mask. Contact lenses or a prescription mask are the usual alternatives.</li>
        </ul>
      </div>
      <div>
        <h2>Silfra snorkeling age, height and weight examples</h2>
        <p>These figures come from the current listings and are not a single park-wide rule.</p>
        <ul className="check-list">
          <li>Arctic Adventures snorkeling: minimum age 12, height 150–200 cm, weight 45–120 kg.</li>
          <li>Adventure Vikings snorkeling: minimum age 12, height 150–200 cm, weight 50–120 kg. Guests over 65 need physician approval.</li>
          <li>Troll Expeditions self-drive snorkeling: minimum age 12, height 135–200 cm, weight 30–140 kg, maximum age 69.</li>
          <li>DIVE.IS snorkeling: minimum height 150 cm, minimum weight 45 kg, maximum height 200 cm, maximum weight 120 kg. Guests 60 and older need a doctor’s signature.</li>
          <li>Diving Island: not for travelers 60 or older or younger than 12, minimum height 145 cm, maximum weight 130 kg.</li>
        </ul>
      </div>
      <div>
        <h2>Silfra diving requirements</h2>
        <ul className="check-list">
          <li>DIVE.IS: PADI Open Water or equivalent, plus drysuit certification and a logged drysuit dive within two years, or at least 10 logged drysuit dives within two years. Minimum age 17.</li>
          <li>Arctic Adventures: previous drysuit diving experience, shown by a drysuit certification card or a logbook with at least 10 drysuit dives. Minimum age 18. Divers must be able to carry heavy equipment about 400 m.</li>
        </ul>
        <p className="inline-links"><Link href="/diving">Compare Silfra diving tours</Link><Link href="/snorkeling">Compare Silfra snorkeling tours</Link></p>
      </div>
    </GuideShell>
  );
}
