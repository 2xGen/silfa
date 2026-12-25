import type { MetadataRoute } from 'next';
import { launchPages } from '@/lib/pages';
import { origin } from '@/lib/site';

const updated = new Date('2026-12-25');

export default function sitemap(): MetadataRoute.Sitemap {
  return launchPages.map(({ path, priority }) => ({
    url: new URL(path, origin).href,
    lastModified: updated,
    changeFrequency: path === '/' || path.startsWith('/tours') || path === '/snorkeling' || path === '/diving' ? 'weekly' : 'monthly',
    priority,
  }));
}
