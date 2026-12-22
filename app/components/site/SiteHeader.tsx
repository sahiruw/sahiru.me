import Link from 'next/link';
import MobileMenu from './MobileMenu';
import ThemeToggle from '../ThemeToggle';
import { SERVICES_PATH } from '../../lib/site';

const pages = [
  { href: '/projects', label: 'Projects' },
  { href: '/work', label: 'Case studies' },
  { href: SERVICES_PATH, label: 'Freelance services' },
];

const sections = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
];

export default function SiteHeader({ audit = true, services = false }: { audit?: boolean; services?: boolean }) {
  // The services page links to its own sections instead of to itself.
  const links = services ? [...pages.slice(0, 2), ...sections] : pages;
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{ background: 'color-mix(in srgb, var(--bg) 88%, transparent)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="brand text-[0.9375rem] min-[380px]:text-base sm:text-lg whitespace-nowrap" style={{ color: 'var(--text)' }}>
          Sahiru Wijesinghe
        </Link>
        <nav aria-label="Main" className="flex items-center gap-2">
          <ul className="hidden md:flex items-center gap-1">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="block px-3 py-2 text-sm hover:underline underline-offset-4" style={{ color: 'var(--text-muted)' }}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={audit ? '#audit' : '/#contact'}
            className="inline-block rounded-md px-3 py-2 text-sm font-semibold whitespace-nowrap"
            style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
          >
            {audit ? 'Book an audit' : 'Contact me'}
          </Link>
          <span className="hidden md:block">
            <ThemeToggle inline />
          </span>
          <MobileMenu links={links} />
        </nav>
      </div>
    </header>
  );
}
