import type { CaseStudy } from './caseStudies';
import { FIVERR_URL, GITHUB_URL, LINKEDIN_URL, SITE_DESCRIPTION, SITE_URL } from './site';

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const abs = (path: string) => new URL(path, SITE_URL).toString();

export function homeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Sahiru Wijesinghe',
        url: abs('/'),
        image: abs('/me3.png'),
        jobTitle: 'Freelance developer',
        description: SITE_DESCRIPTION,
        address: { '@type': 'PostalAddress', addressCountry: 'LK' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Moratuwa' },
        knowsAbout: ['Spreadsheet to web app conversion', 'Google Apps Script', 'Workflow automation', 'Make.com', 'Next.js'],
        sameAs: [GITHUB_URL, LINKEDIN_URL, FIVERR_URL],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'Sahiru Wijesinghe',
        url: abs('/'),
        inLanguage: 'en',
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'Service',
        name: 'Workflow audit',
        serviceType: 'Spreadsheet replacement and workflow automation',
        description:
          'A free 60-minute call and a short written report: how a workflow runs now, what it costs, whether to fix or replace it, and a fixed quote.',
        url: abs('/#audit'),
        provider: { '@id': PERSON_ID },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: abs('/#audit') },
      },
    ],
  };
}

export function breadcrumbSchema(items: [name: string, path: string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
  };
}

export function serviceSchema({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${abs(path)}#service`,
        name,
        serviceType: name,
        description,
        url: abs(path),
        provider: { '@type': 'Person', '@id': PERSON_ID, name: 'Sahiru Wijesinghe', url: abs('/') },
      },
      breadcrumbSchema([
        ['Home', '/'],
        [name, path],
      ]),
    ],
  };
}

export function caseStudySchema(study: CaseStudy) {
  const url = abs(study.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: study.name,
        description: study.description,
        url,
        mainEntityOfPage: url,
        image: abs(`${study.path}/opengraph-image.png`),
        datePublished: study.published,
        inLanguage: 'en',
        author: { '@type': 'Person', '@id': PERSON_ID, name: 'Sahiru Wijesinghe', url: abs('/') },
        isPartOf: { '@id': WEBSITE_ID },
      },
      ...(study.video
        ? [
            {
              '@type': 'VideoObject',
              name: study.video.name,
              description: study.description,
              thumbnailUrl: abs(study.video.poster),
              contentUrl: study.video.src,
              uploadDate: `${study.published}T00:00:00+05:30`,
            },
          ]
        : []),
      breadcrumbSchema([
        ['Home', '/'],
        ['Case studies', '/work'],
        [study.name, study.path],
      ]),
    ],
  };
}
