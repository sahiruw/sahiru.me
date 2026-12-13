import Link from 'next/link';
import { CASE_STUDIES, getCaseStudy } from '../../lib/caseStudies';
import { caseStudySchema } from '../../lib/schema';
import { CASE_STUDY_PATH, KOI_PATH, SPREADSHEET_SERVICE_PATH } from '../../lib/site';
import JsonLd from './JsonLd';

/** "At a glance" facts near the top of a case study, plus its structured data. */
export function CaseStudySummary({ path }: { path: string }) {
  const study = getCaseStudy(path);
  return (
    <section
      aria-labelledby="at-a-glance"
      className="mt-8 p-5 sm:p-6 rounded-2xl border"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}
    >
      <JsonLd data={caseStudySchema(study)} />
      <h2 id="at-a-glance" className="text-lg font-serif font-bold mb-4" style={{ color: 'var(--text)' }}>
        At a glance
      </h2>
      <dl className="space-y-3 text-[15px] sm:text-base leading-relaxed">
        {study.facts.map(([label, value]) => (
          <div key={label} className="grid grid-cols-1 sm:grid-cols-[96px_1fr] sm:gap-4">
            <dt className="font-semibold" style={{ color: 'var(--text)' }}>
              {label}
            </dt>
            <dd style={{ color: 'var(--text-muted)' }}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Links from one case study to all the others. */
export function RelatedWork({ path }: { path: string }) {
  return (
    <nav
      aria-labelledby="more-work"
      className="mt-12 p-5 sm:p-6 rounded-2xl border"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)' }}
    >
      <h2 id="more-work" className="text-lg font-serif font-bold mb-3" style={{ color: 'var(--text)' }}>
        More case studies
      </h2>
      <ul className="space-y-2 text-base">
        {CASE_STUDIES.filter((s) => s.path !== path).map((s) => (
          <li key={s.path}>
            <Link href={s.path} className="underline underline-offset-4" style={{ color: 'var(--text)' }}>
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
      {(path === KOI_PATH || path === CASE_STUDY_PATH) && (
        <p className="mt-4 text-base" style={{ color: 'var(--text-muted)' }}>
          Running on a sheet like this one?{' '}
          <Link href={SPREADSHEET_SERVICE_PATH} className="underline underline-offset-4" style={{ color: 'var(--text)' }}>
            See how I turn a spreadsheet into a web app
          </Link>
          .
        </p>
      )}
    </nav>
  );
}
