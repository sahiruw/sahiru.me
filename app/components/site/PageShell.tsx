import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function PageShell({
  children,
  audit = true,
  services = false,
  className = '',
}: {
  children: React.ReactNode;
  /** The page ends with the audit section, so the header links to it. Off on portfolio pages. */
  audit?: boolean;
  /** The freelance services page: header links to its sections. */
  services?: boolean;
  className?: string;
}) {
  return (
    <div className={`site relative overflow-x-clip min-h-screen ${className}`} style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg"
        style={{ background: 'var(--bg-card)', color: 'var(--text)' }}
      >
        Skip to content
      </a>
      <SiteHeader audit={audit} services={services} />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
