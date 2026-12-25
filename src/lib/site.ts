import type { Metadata } from 'next';

export const name = 'SilfraFissure.org';
export const origin = 'https://silfrafissure.org';
export const description = 'Plan a Silfra fissure trip in Iceland. Compare snorkeling, diving, self-drive tours, Reykjavík pickup, Golden Circle combinations and private experiences.';
export const socialImage = {
  url: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-720x480/0f/d9/d9/2d.jpg',
  width: 720,
  height: 480,
  alt: 'Tour photo of Silfra fissure snorkeling, via Viator',
};

export function pageMetadata(title: string, pageDescription: string, path: string, noindex = false): Metadata {
  const url = new URL(path, origin).href;
  return {
    title,
    description: pageDescription,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: { type: 'website', siteName: name, locale: 'en_US', title, description: pageDescription, url, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description: pageDescription, images: [socialImage] },
  };
}

export function notFoundMetadata(title: string, pageDescription: string): Metadata {
  return {
    title,
    description: pageDescription,
    robots: { index: false, follow: true },
    openGraph: { type: 'website', siteName: name, locale: 'en_US', title, description: pageDescription, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description: pageDescription, images: [socialImage] },
  };
}
