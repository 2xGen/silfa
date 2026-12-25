import Link from 'next/link';
import type { Crumb } from '@/lib/schema';

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {crumbs.map((crumb, index) => (
        index === crumbs.length - 1
          ? <span aria-current="page" key={crumb.href}>{crumb.label}</span>
          : <Link href={crumb.href} key={crumb.href}>{crumb.label}</Link>
      ))}
    </nav>
  );
}
