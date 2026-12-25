import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock3, Columns3, MapPin, Star } from 'lucide-react';
import { durationLabel, meetings, photoStatuses, suits, type Tour } from '@/lib/catalog';
import { isAttributedTourUrl } from '@/lib/tour-booking';
import { affiliateNote } from '@/lib/disclosure';
import styles from './tour-card.module.css';

type Variant = 'grid' | 'horizontal' | 'compact';

function TourPhoto({ entry, variant }: { entry: Tour; variant: Variant }) {
  return (
    <figure className={styles.photo}>
      {entry.listingPhoto && (
        <Image src={entry.listingPhoto} alt={`Listing photo for ${entry.title}`} fill sizes={variant === 'horizontal' ? '(max-width: 700px) 100vw, 360px' : '(max-width: 560px) 100vw, 360px'} />
      )}
      {variant !== 'compact' && entry.tourType === 'private' && <span className={styles.label}>Private tour</span>}
      {variant !== 'compact' && entry.activity === 'dive' && <span className={styles.label}>Scuba diving</span>}
      <figcaption className={styles.photoCredit}>Tour photo via Viator</figcaption>
    </figure>
  );
}

export function TourCard({ entry, variant = 'grid', titleTag: Title = 'h3' }: { entry: Tour; variant?: Variant; titleTag?: 'h3' | 'h4' }) {
  const compact = variant === 'compact';
  return (
    <article className={`${styles.card} ${styles[variant]}`} id={`tour-${entry.id}`}>
      <TourPhoto entry={entry} variant={variant} />
      <div className={styles.body}>
        <p className={styles.location}><MapPin size={15} aria-hidden="true" />{meetings[entry.meeting]}</p>
        <Title className={styles.title}>{entry.title}</Title>
        {entry.rating && <p className={styles.rating}><Star size={16} aria-hidden="true" /><strong>{entry.rating.score.toFixed(1)}</strong><span>({entry.rating.count.toLocaleString('en-US')} reviews)</span><span>· Viator</span></p>}
        <p className={styles.duration}><Clock3 size={16} aria-hidden="true" />{durationLabel(entry.durationMinutes)}</p>
        {!compact && entry.supplier && <p className={styles.operator}>Operated by {entry.supplier}</p>}
        {!compact && <p className={styles.description}>{entry.description}</p>}
        {!compact && <ul className={styles.features}>
          <li>{entry.activity === 'dive' ? 'Scuba diving' : 'Snorkeling'}</li>
          <li>{suits[entry.suit]}</li>
          <li>{entry.tourType === 'private' ? 'Private tour' : entry.tourType === 'shared' ? 'Shared tour' : 'Tour type to confirm'}</li>
          <li>{photoStatuses[entry.photos]}</li>
          {entry.combo !== 'none' && <li>Combination tour</li>}
        </ul>}
      </div>
      <div className={styles.checkout}>
        {entry.price
          ? <p className={styles.rate}><span>From</span><strong>${entry.price.amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}</strong><span>USD / {entry.price.unit}</span></p>
          : <p className={styles.unknownPrice}>See current price</p>}
        <a className={styles.book} href={entry.url} target="_blank" rel="sponsored nofollow noopener noreferrer" data-tour-action={isAttributedTourUrl(entry.url) ? 'affiliate_click' : 'booking_click'}>Check availability <ArrowUpRight size={17} /></a>
        <p className={styles.bookingSource}>Booking via Viator · <a href={entry.url} target="_blank" rel="sponsored nofollow noopener noreferrer">Source tour</a></p>
        <Link className={styles.compare} href={`/compare?tour=${entry.id}`}><Columns3 size={16} /> Compare</Link>
      </div>
      {!compact && <details className={styles.details}>
        <summary>Before you book</summary>
        <div>
          <p><strong>Confirm:</strong> {entry.confirm}</p>
        </div>
      </details>}
    </article>
  );
}

export function TourCollection({ entries, variant = 'grid' }: { entries: readonly Tour[]; variant?: Variant }) {
  return <div className={`${styles.collection} ${styles[`${variant}Collection`]}`}>{entries.map((entry) => <TourCard entry={entry} variant={variant} key={entry.id} />)}</div>;
}

export function AffiliateNote({ note = affiliateNote }: { note?: string }) {
  return <p className="affiliate-note">{note}</p>;
}
