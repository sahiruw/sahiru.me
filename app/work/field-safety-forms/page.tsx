import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';
import PageShell from '../../components/site/PageShell';
import CaseStudyMedia from '../../components/site/CaseStudyMedia';
import AuditSection from '../../components/site/AuditSection';
import { Eyebrow } from '../../components/site/ui';
import { ASBESTOS_PATH, CASE_STUDY_PATH, FIELD_SAFETY_MEDIA, FIELD_SAFETY_PATH, KOI_PATH } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Case study: field safety forms for a quarry contractor | Sahiru Wijesinghe',
  description:
    'Pre-shift inspections, workplace exams and safety meetings for Robert Collins Company, from QR code to filed PDF and alert email. Then the same system for Even Par Mine.',
  alternates: { canonical: FIELD_SAFETY_PATH },
  openGraph: {
    title: 'Every machine checked before every shift, and nobody forwarding PDFs.',
    description:
      'How a quarry and mining contractor moved its MSHA safety paperwork to phone forms that file and email themselves.',
    url: FIELD_SAFETY_PATH,
    type: 'article',
  },
};

function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl sm:text-3xl font-serif font-bold tracking-tight mt-12 mb-4" style={{ color: 'var(--text)' }}>
      {children}
    </h2>
  );
}

function Bullets({ children }: { children: React.ReactNode }) {
  return (
    <ul
      className="space-y-3 pl-5 list-disc marker:text-[var(--amber)] text-base sm:text-lg leading-relaxed"
      style={{ color: 'var(--text-muted)' }}
    >
      {children}
    </ul>
  );
}

const strong = { color: 'var(--text)' } as const;

const timeline: [string, string, string][] = [
  [
    '2025',
    'Forms that file themselves',
    'Pre-Shift Inspection, Work Order, Tool Talk, Workplace Exam, Stormwater Plan and Task Training forms. Each submission becomes a PDF from their own template, filed in the right Drive folder and emailed to the right people.',
  ],
  [
    'Oct 2025',
    'Photos without a sign-in',
    'Google Forms won’t take photo uploads without a Google account, so the Pre-Shift form became a phone web app. The QR codes, Sheets, PDFs and alerts all stayed the same.',
  ],
  [
    '2026',
    'Signatures and a second company',
    'A typed signature on Task Training records instead of a paid e-signature service. Then Robert Collins referred Even Par Mine, which got its own landing page and five forms in under a month.',
  ],
];

export default function FieldSafetyCaseStudy() {
  return (
    <PageShell home={false}>
      <article className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 pt-6 sm:pt-12 pb-16 sm:pb-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-mono mb-8 py-1 hover:underline underline-offset-4"
          style={{ color: 'var(--amber-text)' }}
        >
          <LuArrowLeft aria-hidden="true" /> Home
        </Link>

        <div>
          <Eyebrow>Case study 03</Eyebrow>
        </div>

        <h1
          className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15] mt-5 mb-6 text-balance"
          style={{ color: 'var(--text)' }}
        >
          Every machine checked before every shift, and nobody forwarding PDFs.
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Robert Collins Company is a contractor working on quarry and mine sites, where MSHA expects pre-shift
          inspections, workplace exams and safety meetings on record. Their crews scan a QR code on each machine and
          fill in a form on their phone. Since 2025 I have turned those forms into a system that files and emails its own
          paperwork, and then built the same thing for a second company, Even Par Mine.
        </p>

        <figure className="my-10 sm:my-12">
          <CaseStudyMedia
            mode="video"
            media={FIELD_SAFETY_MEDIA}
            label="One-minute walkthrough of the Even Par Mine safety forms on a phone, with made-up entries"
          />
          <figcaption className="mt-3 text-sm text-center" style={{ color: 'var(--text-faint)' }}>
            1-minute walkthrough of the Even Par Mine forms, recorded in the live app with made-up entries. Nothing was
            submitted.
          </figcaption>
        </figure>

        <H2>What was going wrong</H2>
        <Bullets>
          <li>
            A foreman downloaded each Workplace Exam PDF and forwarded it to the quarry manager by hand, every morning.
          </li>
          <li>
            Equipment and job-site dropdowns had to be kept in step with the master lists by hand, as machines and sites
            came and went.
          </li>
          <li>
            Operators couldn’t attach photos of a problem without signing in to a Google account, and the QR codes were
            already printed and stuck on the machines.
          </li>
        </Bullets>

        <H2>What changed</H2>
        <Bullets>
          <li>
            <strong style={strong}>Dropdowns follow the master lists.</strong> Mark a machine or job site with an X in the
            sheet and it appears on every form.
          </li>
          <li>
            <strong style={strong}>Every submission becomes a filed PDF.</strong> Made from the company’s own Google Doc
            templates and saved to the right Drive folder.
          </li>
          <li>
            <strong style={strong}>The right people hear about it.</strong> Anything marked Bad sends an alert with its
            priority, site type and photos. Copies go to each site’s supervisor or quarry manager from a settings tab the
            safety manager edits himself.
          </li>
          <li>
            <strong style={strong}>Photos from any phone.</strong> The Pre-Shift form runs as a web app, so workers upload up
            to five photos without a Google account.
          </li>
        </Bullets>

        <H2>How it grew</H2>
        <ol className="space-y-6">
          {timeline.map(([when, title, body]) => (
            <li key={title} className="grid grid-cols-[84px_1fr] gap-4">
              <span className="font-mono text-sm pt-1" style={{ color: 'var(--amber-text)' }}>
                {when}
              </span>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                <strong style={strong}>{title}.</strong> {body}
              </p>
            </li>
          ))}
        </ol>

        <figure
          className="mt-12 p-6 sm:p-8 rounded-2xl border"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)' }}
        >
          <blockquote className="text-xl sm:text-2xl font-serif font-bold leading-snug" style={{ color: 'var(--text)' }}>
            “You’re my go-to guy and I always appreciate the quick turnaround.”
          </blockquote>
          <figcaption className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>
            Equipment &amp; Safety Manager, Robert Collins Company
          </figcaption>
        </figure>

        <H2 id="technical-notes">Technical notes</H2>
        <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Google Forms and Sheets with Apps Script for the master-list dropdowns, PDF generation and email routing. The
          phone forms are Next.js on Vercel, with a small Apps Script API in front of the Sheets and a Google service
          account that uploads photos to a Shared Drive. PDFs are built in the background so submitting stays fast,
          dropdowns are cached, and the code lives in the client’s own GitHub account.
        </p>

        <p
          className="mt-10 p-4 rounded-xl border text-base"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)', color: 'var(--text-muted)' }}
        >
          More work:{' '}
          <Link href={CASE_STUDY_PATH} className="font-semibold underline underline-offset-4" style={{ color: 'var(--text)' }}>
            restaurant ordering app
          </Link>{' '}
          ·{' '}
          <Link href={ASBESTOS_PATH} className="font-semibold underline underline-offset-4" style={{ color: 'var(--text)' }}>
            asbestos survey reports
          </Link>{' '}
          ·{' '}
          <Link href={KOI_PATH} className="font-semibold underline underline-offset-4" style={{ color: 'var(--text)' }}>
            koi import system
          </Link>
          .
        </p>
      </article>

      <AuditSection source="case-study-field-safety" />
    </PageShell>
  );
}
