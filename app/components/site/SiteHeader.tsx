import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';
import { CASE_STUDY_PATH } from '../../lib/site';

export default function SiteHeader({ home = true }: { home?: boolean }) {
  const prefix = home ? '' : '/';
  return (
    <header className="relative z-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-serif italic font-semibold text-base sm:text-lg"
          style={{ color: 'var(--text)' }}
        >
          Sahiru Wijesinghe
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          <Link
            href={CASE_STUDY_PATH}
            className="hidden sm:inline-block px-3 py-2 text-sm rounded-lg hover:underline underline-offset-4"
            style={{ color: 'var(--text-muted)' }}
          >
            Case study
          </Link>
          <a
            href={`${prefix}#how-it-works`}
            className="hidden md:inline-block px-3 py-2 text-sm rounded-lg hover:underline underline-offset-4"
            style={{ color: 'var(--text-muted)' }}
          >
            How it works
          </a>
          <a
            href={`${prefix}#faq`}
            className="hidden md:inline-block px-3 py-2 text-sm rounded-lg hover:underline underline-offset-4"
            style={{ color: 'var(--text-muted)' }}
          >
            FAQ
          </a>
          <a
            href="#audit"
            className="px-3 py-2 text-sm font-semibold rounded-lg hover:underline underline-offset-4"
            style={{ color: 'var(--amber-text)' }}
          >
            Book an audit
          </a>
          <ThemeToggle inline />
        </nav>
      </div>
    </header>
  );
}
