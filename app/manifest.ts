import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NEW TECHNOLOGY Mobile & Laptop Service Centre',
    short_name: 'NEW TECHNOLOGY',
    description:
      'Premier certified mobile phone and laptop repair laboratory in Singanallur, Coimbatore. Express screen replacement, battery repair, MacBook logic board micro-soldering.',
    start_url: '/',
    display: 'standalone',
    background_color: '#090d16',
    theme_color: '#090d16',
    orientation: 'portrait',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
