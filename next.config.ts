import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'media-cdn.tripadvisor.com', pathname: '/**' },
      { protocol: 'https', hostname: 'hare-media-cdn.tripadvisor.com', pathname: '/**' },
      { protocol: 'https', hostname: 'dynamic-media-cdn.tripadvisor.com', pathname: '/**' },
      { protocol: 'https', hostname: 'media.tacdn.com', pathname: '/**' },
    ],
  },
};

export default config;
