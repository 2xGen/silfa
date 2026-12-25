import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { affiliateDisclaimer } from '@/lib/disclosure';

function Brand({ tag = 'Independent Silfra planner' }: { tag?: string }) {
  return (
    <Link href="/" className="brand" aria-label={`SilfraFissure.org home — ${tag}`}>
      <span className="brand-name">Silfra<span>Fissure</span><small>.org</small></span>
      <span className="brand-tag">{tag}</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand tag="Compare · Plan · Book" />
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/tours">Tours</Link>
          <Link href="/snorkeling">Snorkeling</Link>
          <Link href="/diving">Diving</Link>
          <Link href="/golden-circle">Golden Circle</Link>
        </nav>
        <Link href="/plan" className="button button-outline header-button">Plan my trip <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Independent planning for Silfra fissure in Thingvellir National Park. We don’t operate tours or sell park tickets.</p>
            <span className="footer-locator"><MapPin size={14} /> Thingvellir, Iceland</span>
          </div>
          <nav aria-label="Explore" className="footer-links">
            <strong>Explore</strong>
            <Link href="/tours">All Silfra tours</Link>
            <Link href="/snorkeling">Snorkeling</Link>
            <Link href="/diving">Diving</Link>
            <Link href="/self-drive">Self-drive tours</Link>
            <Link href="/from/reykjavik">From Reykjavík</Link>
            <Link href="/golden-circle">Golden Circle and Silfra</Link>
            <Link href="/combo-tours">Combination tours</Link>
            <Link href="/private-tours">Private tours</Link>
          </nav>
          <nav aria-label="Plan and resources" className="footer-links">
            <strong>Plan with confidence</strong>
            <Link href="/plan">Trip planner</Link>
            <Link href="/compare">Compare tours</Link>
            <Link href="/drysuit-vs-wetsuit">Drysuit vs wetsuit</Link>
            <Link href="/requirements">Requirements</Link>
            <Link href="/prices">Silfra snorkeling cost</Link>
            <Link href="/getting-there">How to get to Silfra</Link>
            <Link href="/best-time-to-visit">Best time to snorkel Silfra</Link>
            <a href="https://www.thingvellir.is/">Thingvellir National Park <ArrowUpRight size={14} /></a>
          </nav>
        </div>
        <p className="footer-disclaimer">{affiliateDisclaimer} <Link href="/about">About & disclosure</Link></p>
        <div className="footer-bottom">
          <span>SilfraFissure.org · Independent travel planning</span>
          <nav aria-label="Site information"><Link href="/about">About & disclosure</Link><Link href="/privacy">Privacy</Link><Link href="/photo-credits">Photo credits</Link></nav>
        </div>
      </div>
    </footer>
  );
}

export function PlannerCallout({
  title = 'Find the Silfra trip that fits.',
  note = 'Start with snorkeling or diving, then choose self-drive or Reykjavík pickup, suit type and whether you want a combination tour.',
  action = 'Open the trip planner',
}: {
  title?: string;
  note?: string;
  action?: string;
}) {
  return (
    <div className="planner-callout">
      <div className="callout-copy"><span className="eyebrow"><Compass size={16} /> Your Silfra itinerary</span><h2>{title}</h2><p>{note}</p></div>
      <Link href="/plan" className="button button-sand">{action} <ArrowDownRight size={18} /></Link>
    </div>
  );
}
