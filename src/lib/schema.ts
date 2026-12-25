import { origin } from '@/lib/site';

export type Crumb = { href: string; label: string };

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function absoluteUrl(path: string) {
  return new URL(path, origin).href;
}

export function breadcrumbList(path: string, crumbs: Crumb[]) {
  const items = [{ href: '/', label: 'Home' }, ...crumbs];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(path)}#breadcrumbs`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function webPage({
  path, name, description, type = 'WebPage',
}: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage';
}) {
  const url = absoluteUrl(path);
  return {
    '@type': type,
    '@id': `${url}#page`,
    name,
    url,
    description,
    isPartOf: { '@id': `${origin}/#website` },
    breadcrumb: path === '/' ? undefined : { '@id': `${url}#breadcrumbs` },
  };
}

export function faqPage(path: string, items: { question: string; plain: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.plain },
    })),
  };
}

export function tourItemList(path: string, name: string, tours: readonly { id: string; title: string; description: string; listingPhoto?: string }[]) {
  const url = absoluteUrl(path);
  return {
    '@type': 'ItemList',
    '@id': `${url}#catalog`,
    name,
    numberOfItems: tours.length,
    itemListElement: tours.map((tour, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${url}#tour-${tour.id}`,
      name: tour.title,
      item: {
        '@type': 'TouristTrip',
        name: tour.title,
        description: tour.description,
        url: `${url}#tour-${tour.id}`,
        ...(tour.listingPhoto ? { image: tour.listingPhoto } : {}),
      },
    })),
  };
}

export function schemaGraph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
