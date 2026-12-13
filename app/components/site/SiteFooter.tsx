import Link from 'next/link';
import { ASBESTOS_PATH, CASE_STUDY_PATH, EWA_PATH, FIELD_SAFETY_PATH, KOI_PATH, RESUME_PATH, SPREADSHEET_SERVICE_PATH } from '../../lib/site';

export default function SiteFooter() {
  return (
    <footer
      className="relative z-10 py-10 border-t text-sm"
      style={{ borderColor: 'var(--border)', background: 'var(--bg)', color: 'var(--text-faint)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="font-serif italic font-semibold text-base" style={{ color: 'var(--text)' }}>
            Sahiru Wijesinghe
          </p>
          <p className="mt-1 font-mono text-xs">Custom Web Apps • Workflow Automation • API Integration</p>
          <p className="mt-1 font-mono text-xs">© {new Date().getFullYear()} Sahiru Wijesinghe</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href={SPREADSHEET_SERVICE_PATH} className="hover:underline underline-offset-4 py-1">
            Spreadsheet to web app
          </Link>
          <Link href="/work" className="hover:underline underline-offset-4 py-1">
            All case studies
          </Link>
          <Link href={CASE_STUDY_PATH} className="hover:underline underline-offset-4 py-1">
            Restaurant ordering
          </Link>
          <Link href={ASBESTOS_PATH} className="hover:underline underline-offset-4 py-1">
            Asbestos reports
          </Link>
          <Link href={FIELD_SAFETY_PATH} className="hover:underline underline-offset-4 py-1">
            Field safety forms
          </Link>
          <Link href={KOI_PATH} className="hover:underline underline-offset-4 py-1">
            Koi import system
          </Link>
          <Link href={EWA_PATH} className="hover:underline underline-offset-4 py-1">
            AI bill reading
          </Link>
          <Link href="/portfolio" className="hover:underline underline-offset-4 py-1">
            Portfolio
          </Link>
          <Link href="/projects" className="hover:underline underline-offset-4 py-1">
            Engineering work
          </Link>
          <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4 py-1">
            Résumé
          </a>
          <Link href="/#audit" className="hover:underline underline-offset-4 py-1" style={{ color: 'var(--amber-text)' }}>
            Book a workflow audit
          </Link>
        </nav>
      </div>
    </footer>
  );
}
