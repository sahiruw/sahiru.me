import { LuCheck } from 'react-icons/lu';
import { Section, Eyebrow } from './ui';
import AuditForm from './AuditForm';
import { AUDIT_PRICE, SCHEDULING_URL, FIVERR_URL } from '../../lib/site';

const includes = [
  'A 60-minute call about one workflow',
  'A short written report: how it runs now and what it costs you',
  'A clear recommendation: fix it, or replace it',
  'A fixed quote for the work',
];

export default function AuditSection({ source = 'home', muted = true }: { source?: string; muted?: boolean }) {
  return (
    <Section id="audit" labelledBy="audit-title" muted={muted}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <Eyebrow>Next step</Eyebrow>
          <h2
            id="audit-title"
            className="text-3xl sm:text-4xl font-bold font-serif mt-4 tracking-tight"
            style={{ color: 'var(--text)' }}
          >
            Book a workflow audit
          </h2>
          <p className="text-base sm:text-lg mt-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Tell me which workflow is giving you trouble. I&apos;ll reply within one business day with a time for the
            call.
          </p>

          <p className="mt-6 text-2xl font-serif font-bold" style={{ color: 'var(--text)' }}>
            {AUDIT_PRICE}
            <span className="block text-sm font-sans font-normal mt-1" style={{ color: 'var(--text-muted)' }}>
              No obligation to build anything
            </span>
          </p>

          <ul className="mt-6 space-y-3">
            {includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
                <LuCheck aria-hidden="true" className="mt-1 shrink-0" style={{ color: 'var(--amber-text)' }} />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm" style={{ color: 'var(--text-muted)' }}>
            Just need one formula, macro or script fixed?{' '}
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
              style={{ color: 'var(--text)' }}
            >
              Hire me on Fiverr
            </a>{' '}
            for small one-off jobs.
          </p>

          {SCHEDULING_URL && (
            <p className="mt-8 text-sm" style={{ color: 'var(--text-muted)' }}>
              Prefer to pick a time yourself?{' '}
              <a
                href={SCHEDULING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4"
                style={{ color: 'var(--text)' }}
              >
                Book a slot directly
              </a>
              .
            </p>
          )}
        </div>

        <div
          className="lg:col-span-7 p-5 sm:p-8 rounded-3xl border"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <AuditForm source={source} />
        </div>
      </div>
    </Section>
  );
}
