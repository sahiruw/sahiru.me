import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';
import { CASE_STUDY_PATH } from '../../lib/site';

const linkClass = 'px-2.5 sm:px-3 py-2 text-sm rounded-lg hover:underline underline-offset-4';

export default function SiteHeader({ home = true, hasAudit = true }: { home?: boolean; hasAudit?: boolean }) {
  const prefix = home ? '' : '/';
  return (
    <header className="relative z-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="font-serif italic font-semibold text-base sm:text-lg whitespace-nowrap" style={{ color: 'var(--text)' }}>
          Sahiru Wijesinghe
        </Link>
        <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-1">
          <Link href={CASE_STUDY_PATH} className={`hidden md:inline-block ${linkClass}`} style={{ color: 'var(--text-muted)' }}>
            Case study
          </Link>
          <a href={`${prefix}#how-it-works`} className={`hidden lg:inline-block ${linkClass}`} style={{ color: 'var(--text-muted)' }}>
            How it works
          </a>
          <a href={`${prefix}#faq`} className={`hidden lg:inline-block ${linkClass}`} style={{ color: 'var(--text-muted)' }}>
            FAQ
          </a>
          <Link href="/portfolio" className={linkClass} style={{ color: 'var(--text-muted)' }}>
            Portfolio
          </Link>
          <a
            href={hasAudit ? '#audit' : '/#audit'}
            className={`hidden sm:inline-block font-semibold ${linkClass}`}
            style={{ color: 'var(--amber-text)' }}
          >
            Book an audit
          </a>
          <span className="ml-1">
            <ThemeToggle inline />
          </span>
        </nav>
      </div>
    </header>
  );
}
