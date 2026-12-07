import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/structured-data';

// One page for now. Add a URL here whenever a real page is added (hash links are not separate pages).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
