import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import { AuditButton } from './ui';
import { BeforeAfter } from './Mocks';
import { AUDIT_PRICE, CASE_STUDY_PATH } from '../../lib/site';

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-4 pb-14 sm:pt-14 sm:pb-24 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 items-center"
    >
      <div className="text-center lg:text-left">
        <div className="flex items-center justify-center lg:justify-start gap-3 mb-5 sm:mb-6">
          <div className="relative h-10 w-10 rounded-full overflow-hidden ring-2 ring-[var(--border)] shrink-0">
            <Image src="/me3.png" alt="Portrait of Sahiru Wijesinghe" fill sizes="40px" className="object-cover object-top" priority />
          </div>
          <p className="text-left text-xs sm:text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
            Software engineer · 6+ years automating
            <br className="sm:hidden" /> business workflows
          </p>
        </div>

        <h1
          id="hero-title"
          className="text-[1.85rem] leading-[1.15] sm:text-5xl lg:text-[3.25rem] font-serif font-bold tracking-tight text-balance mb-4 sm:mb-6"
          style={{ color: 'var(--text)' }}
        >
          Your operations run on spreadsheets that keep breaking.{' '}
          <span className="italic" style={{ color: 'var(--amber-text)' }}>
            I replace them with systems your team can rely on.
          </span>
        </h1>

        <p className="text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-6 sm:mb-8" style={{ color: 'var(--text-muted)' }}>
          I fix ordering, inventory, scheduling and reporting workflows that live in Google Sheets, Excel and scripts,
          or replace them with a simple web app you own.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-6">
          <AuditButton className="w-full sm:w-auto" />
          <Link
            href={CASE_STUDY_PATH}
            className="inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 decoration-[var(--border)] hover:decoration-[var(--amber)] py-2"
            style={{ color: 'var(--text)' }}
          >
            See the restaurant case study
            <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
          </Link>
        </div>

        <p className="mt-4 text-xs sm:text-sm" style={{ color: 'var(--text-faint)' }}>
          {AUDIT_PRICE} · 60-minute call and a written report · credited against any build
        </p>
      </div>

      <div className="max-w-md lg:max-w-none mx-auto w-full">
        <BeforeAfter />
      </div>
    </section>
  );
}
