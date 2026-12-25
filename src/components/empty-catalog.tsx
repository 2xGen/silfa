import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function EmptyCatalog({ title = 'Silfra tours will appear here' }: { title?: string }) {
  return (
    <div className="notice">
      <h3>{title}</h3>
      <p>No listing matches those filters. Try another activity, meeting option or suit type, or open the full tour list. We only show products that actually visit Silfra.</p>
      <Link className="text-link" href="/plan">Open the trip planner <ArrowRight size={16} /></Link>
    </div>
  );
}
