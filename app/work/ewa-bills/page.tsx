import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';
import PageShell from '../../components/site/PageShell';
import CaseStudyMedia from '../../components/site/CaseStudyMedia';
import AuditSection from '../../components/site/AuditSection';
import { Eyebrow } from '../../components/site/ui';
import { ASBESTOS_PATH, CASE_STUDY_PATH, EWA_MEDIA, EWA_PATH, FIELD_SAFETY_PATH, KOI_PATH } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Case study: AI that reads 1,000 utility bills a month | Sahiru Wijesinghe',
  description:
    'A Make.com automation for a property management company in Bahrain. Every electricity and water bill PDF is read with AI, written to a spreadsheet per building, and compared with last month.',
  alternates: { canonical: EWA_PATH },
  openGraph: {
    title: 'About 1,000 utility bills a month, and nobody types them in.',
    description:
      'How a property management company replaced hand-typed bill spreadsheets with a Make.com scenario and AI extraction.',
    url: EWA_PATH,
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
    'Aug 2026',
    'One property, end to end',
    'The first scenario read one inbox of bills into a spreadsheet. Make’s built-in PDF reader loses the layout of the bill’s fee table, which mixed up fees like Municipality and Sanitary, and I got them reading correctly without paying for an outside OCR service.',
  ],
  [
    'Sep 2026',
    'Last month alongside',
    'The team needed to spot surprise bills. Reading the previous amount from the chart on the PDF would have meant a paid OCR service, so the scenario reads last month’s own workbook instead: free and more reliable.',
  ],
  [
    'Oct 2026',
    'Every property, every month',
    'The same scenario was set up for each property inbox, including ones that receive bills for several buildings, and put on a monthly schedule. It has run every month since.',
  ],
];

export default function EwaCaseStudy() {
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
          <Eyebrow>Case study 05 · AI automation</Eyebrow>
        </div>

        <h1
          className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15] mt-5 mb-6 text-balance"
          style={{ color: 'var(--text)' }}
        >
          About 1,000 utility bills a month, and nobody types them in.
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          A property management company in Bahrain receives an electricity and water bill for every flat, every month, as
          a PDF in one of ten property inboxes. Their staff typed each bill into Excel by hand. I built a Make.com
          automation that reads every bill with AI, writes it to a spreadsheet with one tab per building, puts last
          month’s total next to it, and emails the team a link.
        </p>

        <figure className="my-10 sm:my-12">
          <CaseStudyMedia
            mode="video"
            media={EWA_MEDIA}
            label="One-minute walkthrough of the Make.com scenario that reads utility bills with AI, with the output shown as sample data"
          />
          <figcaption className="mt-3 text-sm text-center" style={{ color: 'var(--text-faint)' }}>
            1-minute walkthrough of the live Make.com scenario. The spreadsheet shown is sample data.
          </figcaption>
        </figure>

        <H2>What was going wrong</H2>
        <Bullets>
          <li>Around 1,000 bill PDFs a month across ten inboxes, each typed into Excel by hand.</li>
          <li>
            Comparing a bill with last month meant opening two spreadsheets side by side, so an unusually high bill could
            go unnoticed.
          </li>
          <li>Some inboxes get bills for several buildings, plus common-area bills that have no flat number at all.</li>
        </Bullets>

        <H2>What changed</H2>
        <Bullets>
          <li>
            <strong style={strong}>AI reads every bill.</strong> Each PDF is turned into text and the AI step pulls out 17
            fields: account and invoice numbers, flat and building, billing period and dates, electricity, water,
            municipality and sanitary fees, consumption, and the amounts due.
          </li>
          <li>
            <strong style={strong}>Last month sits next to every bill.</strong> The scenario reads last month’s workbook
            and adds the previous total to each row, so a surprise bill stands out before anyone pays it.
          </li>
          <li>
            <strong style={strong}>Laid out the way the team works.</strong> One tab per building, rows sorted by flat,
            amounts in BHD to three decimals, totals under each table, and common-area bills on their own tab.
          </li>
          <li>
            <strong style={strong}>Nobody has to start it.</strong> Each property’s scenario runs on a monthly schedule,
            creates that month’s workbook from their template, and emails the team the link when it’s done.
          </li>
        </Bullets>

        <H2>How it came together</H2>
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

        <H2 id="technical-notes">Technical notes</H2>
        <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Make.com scenarios with Zoho Mail, Zoho WorkDrive and Zoho Sheet, one scenario per property inbox. Bills are
          filtered by sender and subject, read with Make’s document extractor, and parsed with the Make AI Toolkit into
          typed fields. Short Python steps group bills by building, sort them by flat and match last month’s totals by
          account number. The larger properties, with well over 100 bills, can be processed in two runs to stay inside
          Make’s time limit and Zoho Sheet’s API limits.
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
          <Link href={FIELD_SAFETY_PATH} className="font-semibold underline underline-offset-4" style={{ color: 'var(--text)' }}>
            field safety forms
          </Link>{' '}
          ·{' '}
          <Link href={KOI_PATH} className="font-semibold underline underline-offset-4" style={{ color: 'var(--text)' }}>
            koi import system
          </Link>
          .
        </p>
      </article>

      <AuditSection source="case-study-ewa" />
    </PageShell>
  );
}
