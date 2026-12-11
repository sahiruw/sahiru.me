import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';
import PageShell from '../../components/site/PageShell';
import CaseStudyMedia from '../../components/site/CaseStudyMedia';
import AuditSection from '../../components/site/AuditSection';
import { Eyebrow } from '../../components/site/ui';
import { CASE_STUDY_PATH } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Case study: one ordering app for three restaurants | Sahiru Wijesinghe',
  description:
    'A restaurant group ordered from three copies of the same Google Sheet, and some orders never reached suppliers. I replaced them with one app the owner runs himself.',
  alternates: { canonical: CASE_STUDY_PATH },
  openGraph: {
    title: 'Their suppliers weren’t getting the orders. The spreadsheet said they had been sent.',
    description:
      'How a three-location restaurant group moved ordering from three Google Sheets to one app the owner runs himself.',
    url: CASE_STUDY_PATH,
    type: 'article',
  },
};

const technicalNotes: [string, string][] = [
  ['Roles', 'Admin, Super Manager, Manager and Worker. Workers are limited to their own location.'],
  [
    'Data model',
    'Products and vendors are shared; par levels, list order, vendor emails and schedules are set per location. Vendor lists can be copied and whole locations duplicated.',
  ],
  [
    'Units',
    'Every item has a counting unit and an ordering unit with a multiplier, so counts convert to how the vendor sells it.',
  ],
  [
    'Scheduling',
    'Daily and weekly triggers for each vendor and location post count links to Slack, and each can be paused.',
  ],
  [
    'Orders',
    'Order quantity is par level minus count. A PDF purchase order is generated and tracked as draft, generated, sent, acknowledged or cancelled.',
  ],
  ['Stack', 'Next.js and React on Vercel; NestJS with Prisma; Supabase PostgreSQL; PDFKit; Slack API'],
];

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

export default function RestaurantOrderingCaseStudy() {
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
          <Eyebrow>Case study</Eyebrow>
        </div>

        <h1
          className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15] mt-5 mb-6 text-balance"
          style={{ color: 'var(--text)' }}
        >
          Their suppliers weren&apos;t getting the orders. The spreadsheet said they had been sent.
        </h1>

        <p className="text-lg sm:text-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          That kept happening to a restaurant group with three locations in the San Diego area. Each location ordered
          from its own copy of the same Google Sheet, connected by scripts. I replaced all three with one app the owner
          runs himself.
        </p>

        {/* 2-minute walkthrough video (demo data only) */}
        <figure className="my-10 sm:my-12">
          <CaseStudyMedia mode="video" />
          <figcaption className="mt-3 text-sm text-center" style={{ color: 'var(--text-faint)' }}>
            2-minute walkthrough, recorded with demo data
          </figcaption>
        </figure>

        <H2>What was going wrong</H2>
        <Bullets>
          <li>
            Orders showed as sent, but some vendors never received them. The owner found out from the vendor, after the
            order was already late.
          </li>
          <li>
            Last week&apos;s counts sometimes stayed in the sheet, so they could be ordered again unless someone cleared
            them by hand.
          </li>
          <li>
            Adding or renaming a vendor meant changing three sheets and three sets of Slack links, and calling the
            developer.
          </li>
        </Bullets>

        <H2>What changed</H2>
        <Bullets>
          <li>
            <strong style={strong}>One app for all three restaurants.</strong> Staff count stock on their phones. The app
            works out what to order and sends each vendor a PDF order.
          </li>
          <li>
            <strong style={strong}>Each restaurant keeps its own settings:</strong> par levels, vendor contacts and order
            schedules.
          </li>
          <li>
            <strong style={strong}>The owner doesn&apos;t need a developer for changes.</strong> He set up a full location
            himself and copied it to the others.
          </li>
        </Bullets>

        <H2>How I worked</H2>
        <Bullets>
          <li>I built the app alongside the live sheets, so ordering never stopped.</li>
          <li>Testing ran in separate Slack channels, so no test order reached a real vendor.</li>
          <li>The app goes live one restaurant at a time, with the old system kept as a fallback.</li>
        </Bullets>

        <p
          className="mt-10 p-4 rounded-xl border italic text-base"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)', color: 'var(--text-muted)' }}
        >
          Now in final testing. Results will be added after the first month live.
        </p>

        <section aria-labelledby="technical-notes" className="mt-16 pt-10 border-t" style={{ borderColor: 'var(--border)' }}>
          <h2
            id="technical-notes"
            className="text-2xl sm:text-3xl font-serif font-bold tracking-tight mb-2 scroll-mt-4"
            style={{ color: 'var(--text)' }}
          >
            Technical notes
          </h2>
          <p className="text-sm mb-6" style={{ color: 'var(--text-faint)' }}>
            For technical readers.
          </p>
          <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            <table className="w-full text-left text-sm sm:text-base">
              <thead className="sr-only">
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Detail</th>
                </tr>
              </thead>
              <tbody>
                {technicalNotes.map(([area, detail], i) => (
                  <tr
                    key={area}
                    className="flex flex-col sm:table-row"
                    style={{
                      background: i % 2 ? 'var(--bg-muted)' : 'var(--bg-card)',
                      borderTop: i ? '1px solid var(--border)' : undefined,
                    }}
                  >
                    <th
                      scope="row"
                      className="px-5 pt-4 sm:py-4 sm:w-40 align-top font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold"
                      style={{ color: 'var(--amber-text)' }}
                    >
                      {area}
                    </th>
                    <td className="px-5 pt-1 pb-4 sm:py-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>

      <AuditSection source="case-study" />
    </PageShell>
  );
}
