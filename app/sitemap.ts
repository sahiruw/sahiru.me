import type { MetadataRoute } from 'next';
import { projects } from './api/projects/projects';
import { CASE_STUDIES } from './lib/caseStudies';
import { SITE_URL } from './lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/work',
    ...CASE_STUDIES.map((s) => s.path),
    '/portfolio',
    '/projects',
    ...projects.map((p) => `/projects/${p.id}`),
  ];
  return paths.map((path) => ({ url: new URL(path, SITE_URL).toString() }));
}
