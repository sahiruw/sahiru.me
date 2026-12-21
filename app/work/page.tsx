import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AuditSection from '../components/site/AuditSection';
import CaseStudyMedia from '../components/site/CaseStudyMedia';
import JsonLd from '../components/site/JsonLd';
import PageShell from '../components/site/PageShell';
import { CASE_STUDIES } from '../lib/caseStudies';
import { breadcrumbSchema } from '../lib/schema';

const description =
  'Five real projects: spreadsheets and manual paperwork replaced with web apps, phone forms and AI automation for small businesses in the US, UK and Bahrain.';

export const metadata: Metadata = {
  title: 'Case studies: spreadsheets replaced with web apps | Sahiru Wijesinghe',
  description,
  alternates: { canonical: '/work' },
  openGraph: {
    title: 'Case studies: spreadsheets replaced with web apps',
    description,
    url: '/work',
    type: 'website',
    images: ['/services/opengraph-image.png'],
  },
};

const crateColors = ['c-blue', 'c-yellow', 'c-red', 'c-white', 'c-ink'];

export default function WorkIndex() {
  return (
    <PageShell>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          ...breadcrumbSchema([
            ['Home', '/'],
            ['Case studies', '/work'],
          ]),
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
        <h1
          className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15] mb-5 text-balance"
          style={{ color: 'var(--text)' }}
        >
          Case studies
        </h1>
        <p className="text-lg sm:text-xl leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>
          Spreadsheets and manual paperwork I replaced with web apps, phone forms and AI automation.
        </p>

        <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {CASE_STUDIES.map((s, i) => (
            <li key={s.path}>
              <Link href={s.path} className="group block rounded-lg">
                <span className={`crate crate-photo ${crateColors[i % crateColors.length]}`}>
                  {s.tile ? (
                    <span className="relative block w-full aspect-video overflow-hidden">
                      <Image src={s.tile} alt={s.tileAlt} fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
                    </span>
                  ) : (
                    <CaseStudyMedia mode="poster" />
                  )}
                </span>
                <h2
                  className="mt-5 text-xl sm:text-2xl font-serif font-bold group-hover:underline underline-offset-4"
                  style={{ color: 'var(--text)' }}
                >
                  {s.name}
                </h2>
                <p className="mt-2 text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {s.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <AuditSection source="work-index" />
    </PageShell>
  );
}
