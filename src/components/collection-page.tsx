import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import { GuideShell } from '@/components/guide-shell';
import type { FaqItem } from '@/components/faq-list';
import type { Tour } from '@/lib/catalog';
import { tourItemList } from '@/lib/schema';

export function CollectionPage({
  eyebrow, title, lead, photo, crumbs, facts, related, tours, intro, faq, faqHeading, description, compareHref = '/tours',
}: {
  eyebrow: string;
  title: string;
  lead: string;
  photo: Tour | null;
  crumbs: { href: string; label: string }[];
  facts?: { label: string; value: string }[];
  related: { href: string; label: string }[];
  tours: readonly Tour[];
  intro: React.ReactNode;
  faq?: FaqItem[];
  faqHeading?: string;
  description?: string;
  compareHref?: string;
}) {
  const path = crumbs.at(-1)?.href ?? '/tours';
  return (
    <GuideShell
      eyebrow={eyebrow}
      title={title}
      lead={lead}
      photo={photo}
      crumbs={crumbs}
      facts={facts}
      related={related}
      faq={faq}
      faqHeading={faqHeading}
      description={description}
      schemaType="CollectionPage"
      extraSchema={[tourItemList(path, title, tours)]}
      compareHref={compareHref}
      fullWidth={(
        <section>
          <AffiliateNote />
          {tours.length ? <TourCollection entries={tours} variant="horizontal" /> : <EmptyCatalog />}
        </section>
      )}
    >
      {intro}
    </GuideShell>
  );
}
