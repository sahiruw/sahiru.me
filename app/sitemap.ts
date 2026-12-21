import type { MetadataRoute } from 'next';
import { projects } from './api/projects/projects';
import { CASE_STUDIES } from './lib/caseStudies';
import { SERVICES_PATH, SITE_URL } from './lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    SERVICES_PATH,
    '/work',
    ...CASE_STUDIES.map((s) => s.path),
    '/projects',
    ...projects.map((p) => `/projects/${p.id}`),
  ];
  return paths.map((path) => ({ url: new URL(path, SITE_URL).toString() }));
}
