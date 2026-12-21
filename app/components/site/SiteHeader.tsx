import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';
import { SERVICES_PATH } from '../../lib/site';

const linkClass = 'px-2.5 sm:px-3 py-2 text-sm rounded-lg hover:underline underline-offset-4';

export default function SiteHeader({ audit = true, services = false }: { audit?: boolean; services?: boolean }) {
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{ background: 'color-mix(in srgb, var(--bg) 88%, transparent)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="brand font-semibold text-base sm:text-lg whitespace-nowrap" style={{ color: 'var(--text)' }}>
          Sahiru Wijesinghe
        </Link>
        <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-1">
          <Link href="/projects" className={`hidden ${audit ? 'lg:inline-block' : 'sm:inline-block'} ${linkClass}`} style={{ color: 'var(--text-muted)' }}>
            Projects
          </Link>
          <Link href="/work" className={`${!audit ? 'inline-block' : 'hidden md:inline-block'} ${linkClass}`} style={{ color: 'var(--text-muted)' }}>
            Case studies
          </Link>
          {services ? (
            <>
              <a href="#how-it-works" className={`hidden lg:inline-block ${linkClass}`} style={{ color: 'var(--text-muted)' }}>
                How it works
              </a>
              <a href="#faq" className={`hidden lg:inline-block ${linkClass}`} style={{ color: 'var(--text-muted)' }}>
                FAQ
              </a>
            </>
          ) : (
            <Link href={SERVICES_PATH} className={`hidden sm:inline-block ${linkClass}`} style={{ color: 'var(--text-muted)' }}>
              Freelance
            </Link>
          )}
          {audit && (
            <a
              href="#audit"
              className="ml-1 sm:ml-2 inline-block rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap"
              style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
            >
              Book an audit
            </a>
          )}
          <span className="ml-1">
            <ThemeToggle inline />
          </span>
        </nav>
      </div>
    </header>
  );
}
