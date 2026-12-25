import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { PlannerCallout } from '@/components/chrome';
import { FaqList, type FaqItem } from '@/components/faq-list';
import { JsonLd } from '@/components/json-ld';
import type { Tour } from '@/lib/catalog';
import { breadcrumbList, schemaGraph, webPage } from '@/lib/schema';

function GuideAside({ related }: { related: { href: string; label: string }[] }) {
  return (
    <aside>
      <div className="related-links">
        <h2>Related Silfra pages</h2>
        {related.map((item) => <Link href={item.href} key={item.href}>{item.label} <ArrowRight size={14} /></Link>)}
      </div>
      <div className="sources">
        <h2>Official sources</h2>
        <p>Park access and local rules come from Thingvellir National Park, not from this website.</p>
        <a href="https://www.thingvellir.is/">Thingvellir National Park <ArrowUpRight size={14} /></a>
      </div>
    </aside>
  );
}

export function GuideShell({
  eyebrow, title, lead, photo, crumbs, facts, children, related, fullWidth,
  compareLabel = 'Compare tours', compareHref = '/tours',
  primaryLabel = 'Plan my trip', primaryHref = '/plan',
  showAside = true, callout, faq, faqHeading, description, schemaType = 'WebPage', extraSchema = [],
}: {
  eyebrow: string;
  title: string;
  lead: string;
  photo: Pick<Tour, 'listingPhoto' | 'title' | 'url'> | null;
  crumbs: { href: string; label: string }[];
  facts?: { label: string; value: string }[];
  children: React.ReactNode;
  related: { href: string; label: string }[];
  fullWidth?: React.ReactNode;
  compareLabel?: string;
  compareHref?: string;
  primaryLabel?: string;
  primaryHref?: string;
  showAside?: boolean;
  callout?: { title?: string; note?: string; action?: string };
  faq?: FaqItem[];
  faqHeading?: string;
  description?: string;
  schemaType?: 'WebPage' | 'CollectionPage';
  extraSchema?: object[];
}) {
  const path = crumbs.at(-1)?.href ?? '/';
  const structuredData = schemaGraph([
    webPage({ path, name: title, description: description ?? lead, type: schemaType }),
    breadcrumbList(path, crumbs),
    ...extraSchema,
  ]);

  return (
    <div className="wrap inner-page">
      <Breadcrumbs crumbs={crumbs} />
      <div className="guide-hero">
        <header className="page-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{lead}</p>
          <div className="inline-links">
            <Link className="button button-blue" href={primaryHref}>{primaryLabel} <ArrowRight size={16} /></Link>
            <Link href={compareHref}>{compareLabel}</Link>
          </div>
        </header>
        {photo?.listingPhoto && (
          <figure>
            <div className="guide-hero-photo"><Image src={photo.listingPhoto} alt={`Listing photo for ${photo.title}`} fill sizes="(max-width: 760px) 100vw, 520px" /></div>
            <figcaption>Tour photo via Viator · <a href={photo.url} target="_blank" rel="sponsored nofollow noopener noreferrer">Source tour</a></figcaption>
          </figure>
        )}
      </div>
      {facts && <dl className="facts-row">{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
      {fullWidth ? (
        <>
          <div className="guide-prose guide-intro">{children}</div>
          <div className="guide-fullwidth">{fullWidth}</div>
          {showAside ? <div className="guide-aside-row"><GuideAside related={related} /></div> : null}
        </>
      ) : (
        <div className="guide-content">
          <div className="guide-prose">{children}</div>
          {showAside ? <GuideAside related={related} /> : null}
        </div>
      )}
      {faq?.length ? <div className="section"><FaqList items={faq} heading={faqHeading} /></div> : null}
      <section className="section"><PlannerCallout {...callout} /></section>
      <JsonLd data={structuredData} />
    </div>
  );
}
