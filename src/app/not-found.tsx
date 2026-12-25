import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { notFoundMetadata } from '@/lib/site';

const title = 'Page not found';
const description = 'This path is not part of the SilfraFissure.org trip planner. Return to the planner to compare Silfra tours.';

export const metadata = notFoundMetadata(title, description);

export default function NotFound() {
  return <section className="wrap inner-page page-intro"><p className="eyebrow">Page not found</p><h1>This path ends here.</h1><p>Go back to the planner to compare snorkeling, diving and combination tours.</p><Link className="button button-blue" href="/plan">Open the trip planner <ArrowRight size={17} /></Link></section>;
}
