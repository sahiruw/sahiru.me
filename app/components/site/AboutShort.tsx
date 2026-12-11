import Link from 'next/link';
import { Section, SectionHeader } from './ui';
import { CASE_STUDY_PATH, RESUME_PATH } from '../../lib/site';

export default function AboutShort() {
  return (
    <Section id="about" labelledBy="about-title" muted>
      <div className="max-w-3xl mx-auto">
        <SectionHeader id="about-title" eyebrow="About" title="Hi, I’m Sahiru" />
        <div className="space-y-4 text-base sm:text-lg leading-relaxed text-center" style={{ color: 'var(--text-muted)' }}>
          <p>
            I’m a Software Engineer at Sysco Labs, with a First Class degree in Computer Science and Engineering
            from the University of Moratuwa.
          </p>
          <p>
            For 6+ years I’ve automated spreadsheets and business workflows for 700+ freelance clients. Now I help
            businesses replace the workflows that have outgrown the sheet.
          </p>
        </div>

        <div
          className="mt-10 p-5 sm:p-6 rounded-2xl border text-sm leading-relaxed"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <h3 className="font-mono text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--text-faint)' }}>
            For technical teams
          </h3>
          <p>
            I work in TypeScript, React and Next.js, NestJS, Python, PostgreSQL, Google Apps Script and AWS. See
            the{' '}
            <Link href={`${CASE_STUDY_PATH}#technical-notes`} className="underline underline-offset-4" style={{ color: 'var(--text)' }}>
              case study’s technical notes
            </Link>
            ,{' '}
            <Link href="/projects" className="underline underline-offset-4" style={{ color: 'var(--text)' }}>
              other engineering work
            </Link>{' '}
            or{' '}
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
              style={{ color: 'var(--text)' }}
            >
              my résumé (PDF)
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}
