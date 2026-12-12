import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';
import PageShell from '../../components/site/PageShell';
import CaseStudyMedia from '../../components/site/CaseStudyMedia';
import AuditSection from '../../components/site/AuditSection';
import { Eyebrow } from '../../components/site/ui';
import { ASBESTOS_PATH, CASE_STUDY_PATH, EWA_PATH, FIELD_SAFETY_PATH, KOI_MEDIA, KOI_PATH } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Case study: a koi importer’s spreadsheet, rebuilt as a web app | Sahiru Wijesinghe',
  description:
    'A Hawaii-based koi importer ran purchasing, shipping and invoicing on a 27-tab Google Sheet. I fixed it under deadline, then rebuilt it as KoiTrade, a web app with bulk upload, per-breeder shipping, Excel invoices and staff roles.',
  alternates: { canonical: KOI_PATH },
  openGraph: {
    title: 'From a 27-tab spreadsheet to an app the assistant can use safely.',
    description:
      'How a koi importer moved purchasing, shipping paperwork and invoices from a fragile Google Sheet to a web app.',
    url: KOI_PATH,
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
    'Nov 2024',
    'Rescue the sheet',
    'A staff edit broke the formulas behind the shipping list and invoices the day before the owner’s paperwork was due. I restored them, locked the formula cells, and kept the Apps Script that moves koi between the purchase and shipped tabs.',
  ],
  [
    'Mar 2025',
    'Agree to rebuild',
    'The owner wrote a scope of work from his own tabs, and we turned it into a web app with a real database and an assistant role, so one wrong edit could no longer break every report.',
  ],
  [
    'Jul 2025',
    'Keep the purchase sheet',
    'He kept typing purchases into the sheet he knew. The app takes that sheet as a CSV and imports just the rows he needs.',
  ],
  [
    'Oct 2025',
    'Live for the buying season',
    'Moved to the importer’s own server and subdomain, with the database in their own account, ahead of the autumn buying trip. Changes since then, like showing unshipped purchases on invoices and shipping cost per koi in Excel, go to a staging copy first.',
  ],
];

export default function KoiCaseStudy() {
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
          <Eyebrow>Case study 04</Eyebrow>
        </div>

        <h1
          className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15] mt-5 mb-6 text-balance"
          style={{ color: 'var(--text)' }}
        >
          From a 27-tab spreadsheet to an app the assistant can use safely.
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          A koi importer in Hawaii buys hundreds of fish a season from breeders in Japan and ships them to buyers in the
          US. Purchases, shipping requests, packing lists, invoices and photo sheets all lived in one Google Sheet with 27
          tabs and more than 2,000 shipped koi on record. I kept that sheet running, then rebuilt it as KoiTrade, a web app
          the owner and his assistant use every day.
        </p>

        <figure className="my-10 sm:my-12">
          <CaseStudyMedia
            mode="video"
            media={KOI_MEDIA}
            label="One-minute walkthrough of the KoiTrade app, recorded on a local copy with customer names changed"
          />
          <figcaption className="mt-3 text-sm text-center" style={{ color: 'var(--text-faint)' }}>
            1-minute walkthrough, recorded on a local copy of the app. Customer names are changed.
          </figcaption>
        </figure>

        <H2>What was going wrong</H2>
        <Bullets>
          <li>
            Every report was a formula reading the purchase tab. When anyone edited the wrong cell, the shipping list and
            invoices quietly stopped matching.
          </li>
          <li>
            To stop that, the formula cells were locked, which also meant the assistant couldn’t generate shipping
            requests. The owner did them himself.
          </li>
          <li>
            A breeder’s koi could only ship on one date, and carton numbers were assigned by hand in a separate Excel
            file.
          </li>
        </Bullets>

        <H2>What changed</H2>
        <Bullets>
          <li>
            <strong style={strong}>A day of buying in one upload.</strong> The owner still types purchases into his sheet,
            then uploads it as a CSV. Every row is checked, new customers are picked up, and he sees a preview before
            anything is saved.
          </li>
          <li>
            <strong style={strong}>Shipping per breeder and per date.</strong> PO by Breeder sets ship dates, boxes and
            groupings. Total weight and shipping cost per koi are worked out, and one breeder’s koi can go out over two
            days.
          </li>
          <li>
            <strong style={strong}>The paperwork comes out in their formats.</strong> Shipping requests, invoices and
            packing lists are filled into their own Excel templates. Photo sheets for breeders, buyers and koi boarding in
            Japan come straight from the Google Drive picture folder as PDFs.
          </li>
          <li>
            <strong style={strong}>Roles instead of locked cells.</strong> The admin sees everything. The assistant enters
            shipping and box details and generates forms, but can’t change prices or koi records.
          </li>
        </Bullets>

        <H2>How it happened</H2>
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
            “I really want my assistant to be able to use the site safely.”
          </blockquote>
          <figcaption className="mt-3 text-sm" style={{ color: 'var(--text-muted)' }}>
            Owner, koi import business, asking for the change that started the rebuild
          </figcaption>
        </figure>

        <H2 id="technical-notes">Technical notes</H2>
        <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Next.js with Supabase for the PostgreSQL database and sign-in, in the client’s own account. Each koi’s picture
          ID is its key, and the ID also encodes the purchase date, which drives the sales-by-period report. A Google
          service account reads koi photos from the yearly Drive folder set in the app’s settings and fills the Excel
          templates kept in Drive. Report generation runs on the client’s own server, because serverless hosting cut off
          the longer reports at ten seconds.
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
          <Link href={EWA_PATH} className="font-semibold underline underline-offset-4" style={{ color: 'var(--text)' }}>
            AI bill reading
          </Link>
          .
        </p>
      </article>

      <AuditSection source="case-study-koi" />
    </PageShell>
  );
}
