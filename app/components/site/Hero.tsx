import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import { AuditButton } from './ui';
import { AUDIT_PRICE, CASE_STUDY_PATH } from '../../lib/site';

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-4 pb-14 sm:pt-16 sm:pb-24 text-center"
    >
      <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
        <div className="relative h-11 w-11 sm:h-12 sm:w-12 rounded-full overflow-hidden ring-2 ring-[var(--border)] shrink-0">
          <Image
            src="/me3.png"
            alt="Portrait of Sahiru Wijesinghe"
            fill
            sizes="48px"
            className="object-cover object-top"
            priority
          />
        </div>
        <p className="text-left text-xs sm:text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
          <span className="font-semibold" style={{ color: 'var(--text)' }}>Sahiru Wijesinghe</span>
          <br />
          Workflow systems for small and mid-size businesses
        </p>
      </div>

      <h1
        id="hero-title"
        className="text-[1.95rem] leading-[1.15] sm:text-5xl lg:text-[3.4rem] font-serif font-bold tracking-tight text-balance mb-4 sm:mb-6"
        style={{ color: 'var(--text)' }}
      >
        Your operations run on spreadsheets that keep breaking.{' '}
        <span className="italic" style={{ color: 'var(--amber-text)' }}>
          I replace them with systems your team can rely on.
        </span>
      </h1>

      <p
        className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8"
        style={{ color: 'var(--text-muted)' }}
      >
        I fix ordering, inventory, scheduling and reporting workflows that live in Google Sheets, Excel and
        scripts, or replace them with a simple web app you own.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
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
    </section>
  );
}
