import ScrollAndCursor from '../ScrollAndCursor';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function PageShell({
  children,
  home = true,
  hasAudit = true,
}: {
  children: React.ReactNode;
  home?: boolean;
  hasAudit?: boolean;
}) {
  return (
    <div className="relative overflow-x-hidden min-h-screen" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg"
        style={{ background: 'var(--bg-card)', color: 'var(--text)' }}
      >
        Skip to content
      </a>
      <ScrollAndCursor />
      <div className="grain-overlay" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-30 hidden sm:block"
        style={{ background: 'radial-gradient(circle, var(--amber-light), transparent 70%)' }}
      />
      <SiteHeader home={home} hasAudit={hasAudit} />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
