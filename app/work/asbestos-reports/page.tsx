import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';
import PageShell from '../../components/site/PageShell';
import CaseStudyMedia from '../../components/site/CaseStudyMedia';
import AuditSection from '../../components/site/AuditSection';
import { Eyebrow } from '../../components/site/ui';
import { ASBESTOS_MEDIA, ASBESTOS_PATH, CASE_STUDY_PATH } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Case study: asbestos survey reports written on site | Sahiru Wijesinghe',
  description:
    'An asbestos surveyor wrote notes on site and typed every Word report at home. Now he fills one form on his phone and the finished report arrives by email.',
  alternates: { canonical: ASBESTOS_PATH },
  openGraph: {
    title: 'He surveyed all day, then typed reports all evening.',
    description:
      'How an asbestos surveying firm went from notebook and photos to a finished 30-page report generated from a phone form.',
    url: ASBESTOS_PATH,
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

const steps: [string, string][] = [
  ['On site', 'The surveyor fills in one form on his phone: client, address, dates, then one section per material found.'],
  ['Photos', 'He takes photos inside the form. Phone photos, including HEIC, are converted and uploaded while he keeps working.'],
  ['Presets', 'Picking a material fills in the location, asbestos type, scores and recommended actions from the firm’s own preset sheet.'],
  ['Submit', 'He submits and moves on to the next job. Reports are built in the background, so he never waits.'],
  ['Inbox', 'About a minute later the report arrives by email: a PDF to send and a Word file to edit, plus a link to correct the form and rebuild it.'],
];

export default function AsbestosReportsCaseStudy() {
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
          <Eyebrow>Case study 02</Eyebrow>
        </div>

        <h1
          className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15] mt-5 mb-6 text-balance"
          style={{ color: 'var(--text)' }}
        >
          He surveyed buildings all day, then typed up the reports all evening.
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          A UK asbestos surveying firm recorded every finding in a notebook and took photos on a camera. Back home, each
          survey became a Word report, typed and laid out one at a time. Now the surveyor fills in one form on his phone
          and the finished report is waiting in his inbox.
        </p>

        <figure className="my-10 sm:my-12">
          <CaseStudyMedia
            mode="video"
            media={ASBESTOS_MEDIA}
            label="One-minute walkthrough of the asbestos survey form and report, using made-up data"
          />
          <figcaption className="mt-3 text-sm text-center" style={{ color: 'var(--text-faint)' }}>
            1-minute walkthrough, recorded in the real app with made-up data
          </figcaption>
        </figure>

        <H2>What was going wrong</H2>
        <Bullets>
          <li>Every survey was written up twice: once in the notebook on site, then again in Word at home.</li>
          <li>
            Photos had to be found, renamed and pasted into the right box of a 30-page template by hand, for every
            material.
          </li>
          <li>
            Reports could only be written after the day’s surveys were done, so evenings went on paperwork and clients
            waited.
          </li>
        </Bullets>

        <H2>What changed</H2>
        <Bullets>
          <li>
            <strong style={strong}>One form on the phone, filled in on site.</strong> The next project number and the
            reinspection date fill themselves in.
          </li>
          <li>
            <strong style={strong}>The firm’s own Word template, filled in automatically.</strong> Every field and photo
            goes to a fixed place, so the layout is the same on every report.
          </li>
          <li>
            <strong style={strong}>Nothing to wait for.</strong> Reports build in the background, so he can submit one
            survey and start the next. At home he only reviews the emails.
          </li>
          <li>
            <strong style={strong}>The firm controls the wording.</strong> Materials, locations and recommended actions
            come from a preset sheet they edit themselves.
          </li>
        </Bullets>

        <H2>How it works</H2>
        <ol className="space-y-4">
          {steps.map(([title, body], i) => (
            <li key={title} className="flex gap-4">
              <span
                className="h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-sm font-mono font-semibold"
                style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                <strong style={strong}>{title}.</strong> {body}
              </p>
            </li>
          ))}
        </ol>

        <H2 id="technical-notes">Technical notes</H2>
        <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          A Next.js form on Vercel, built for phones. Photos upload one by one in the background, with HEIC photos
          converted in the browser first. Each survey is saved to Google Sheets, photos are stored in Google Drive, and a
          Google Workspace automation fills the Word template, makes the PDF and emails both files.
        </p>

        <p
          className="mt-10 p-4 rounded-xl border text-base"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)', color: 'var(--text-muted)' }}
        >
          Also see{' '}
          <Link href={CASE_STUDY_PATH} className="font-semibold underline underline-offset-4" style={{ color: 'var(--text)' }}>
            case study 01: one ordering app for three restaurants
          </Link>
          .
        </p>
      </article>

      <AuditSection source="case-study-asbestos" />
    </PageShell>
  );
}
