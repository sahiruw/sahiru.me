import Link from 'next/link';
import Image from 'next/image';
import { Section } from './ui';
import { CASE_STUDY_PATH, RESUME_PATH } from '../../lib/site';

export default function AboutShort() {
  return (
    <Section id="about" labelledBy="about-title" muted>
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-8 sm:gap-10 items-start">
        <div className="relative h-28 w-28 sm:h-40 sm:w-40 rounded-2xl overflow-hidden border mx-auto sm:mx-0" style={{ borderColor: 'var(--border)' }}>
          <Image src="/me3.png" alt="Sahiru Wijesinghe" fill sizes="160px" className="object-cover object-top" />
        </div>
        <div>
        <h2 id="about-title" className="text-3xl sm:text-4xl font-bold font-serif tracking-tight text-center sm:text-left" style={{ color: 'var(--text)' }}>
          Hi, I’m Sahiru
        </h2>
        <div className="mt-4 space-y-4 text-base sm:text-lg leading-relaxed text-center sm:text-left" style={{ color: 'var(--text-muted)' }}>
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
            <Link href="/portfolio" className="underline underline-offset-4" style={{ color: 'var(--text)' }}>
              my portfolio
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
      </div>
    </Section>
  );
}
