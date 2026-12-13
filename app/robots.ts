import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/site';

// Every crawler is welcome, including AI search and AI training crawlers.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
