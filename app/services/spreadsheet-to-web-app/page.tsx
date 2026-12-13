import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AuditSection from '../../components/site/AuditSection';
import JsonLd from '../../components/site/JsonLd';
import PageShell from '../../components/site/PageShell';
import { AuditButton } from '../../components/site/ui';
import { serviceSchema } from '../../lib/schema';
import { CASE_STUDY_PATH, KOI_PATH, KOI_TILE, SPREADSHEET_SERVICE_PATH } from '../../lib/site';

const description =
  'I turn Excel and Google Sheets systems into web apps for small businesses: one workflow, a fixed quote and code you own. Start with a free workflow audit.';

export const metadata: Metadata = {
  title: 'Turn a spreadsheet into a web app | Sahiru Wijesinghe',
  description,
  alternates: { canonical: SPREADSHEET_SERVICE_PATH },
  openGraph: {
    title: 'Turn your spreadsheet into a web app',
    description,
    url: SPREADSHEET_SERVICE_PATH,
    type: 'website',
    images: ['/opengraph-image.png'],
  },
};

const muted = { color: 'var(--text-muted)' } as const;
const strong = { color: 'var(--text)' } as const;
const linkClass = 'underline underline-offset-4 decoration-[var(--amber)]';

const options: [title: string, body: string][] = [
  [
    'Keep the spreadsheet',
    'One or two people use it, mistakes are easy to spot, and it does the job. If it only needs a formula or script repaired, I can fix or stabilize it instead.',
  ],
  [
    'Use an existing product',
    'Your process is a common one, and you’re happy to work the way the product works. If something off the shelf fits, it is usually the simpler choice.',
  ],
  [
    'Build a web app',
    'Several people or locations depend on the sheet, a wrong edit breaks other reports, or the way you work doesn’t fit a ready-made product.',
  ],
];

const gains: [title: string, body: string][] = [
  [
    'Each person sees only what they need.',
    'In the koi importer’s app, the assistant enters shipping details and generates forms, but can’t change prices or koi records.',
  ],
  [
    'Mistakes are caught on the way in.',
    'The same app checks every row of an upload and shows a preview before anything is saved.',
  ],
  [
    'One place to change things.',
    'The restaurant app replaces three copies of one sheet. Each location keeps its own stock levels, vendor contacts and order schedules.',
  ],
  [
    'Your paperwork still looks like yours.',
    'Invoices and packing lists can be filled into the Excel templates you already use.',
  ],
];

const steps: [title: string, body: string][] = [
  [
    'Free workflow audit',
    'A 60-minute call where you walk me through the sheet. You get a short written report: how it runs now, what it costs you, whether to fix or replace it, and a fixed quote.',
  ],
  [
    'Build one workflow',
    'I start with the workflow that causes the most trouble. A web app that replaces one workflow takes about 30 days, with a written update every week.',
  ],
  [
    'Run both side by side',
    'Your spreadsheet keeps working while the app is built and tested, so the business doesn’t stop for the switch.',
  ],
  [
    'Switch over',
    'You own the code and the data. Run it yourself, or take a monthly care plan for hosting, fixes and small changes.',
  ],
];

const priceFactors = [
  'How many workflows the sheet really runs. One ordering process is a smaller job than purchasing, shipping and invoicing together.',
  'How many kinds of user there are, and what each one may see or change.',
  'What it has to connect to, such as email, Slack, Google Drive or another system.',
  'Which documents it has to produce, and how closely they must match your templates.',
  'How much existing data has to move, and how clean it is.',
];

const faqs: [q: string, a: string][] = [
  [
    'Does it work for both Excel and Google Sheets?',
    'Yes. The app replaces the process the sheet runs, so it doesn’t matter whether that sheet is in Excel or Google Sheets, or whether it uses macros or Apps Script.',
  ],
  [
    'Can we keep using a spreadsheet for part of it?',
    'Yes, when it helps. The koi importer still types purchases into the sheet he knows, then uploads it to the app as a CSV file.',
  ],
  [
    'How long does it take?',
    'About 30 days for a web app that replaces one workflow. Larger systems take longer: the koi importer’s rebuild was agreed in March 2025 and went live that October.',
  ],
  [
    'How much does it cost?',
    'It depends on the project, so I don’t publish a price list. You get a fixed quote after the free audit, before you commit to anything.',
  ],
  [
    'Will we depend on you afterwards?',
    'No. You have full access to the code and the data, so you can run the app yourself or hand it to another developer.',
  ],
];

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight mt-14 mb-5" style={strong}>
      {children}
    </h2>
  );
}

export default function SpreadsheetToWebApp() {
  return (
    <PageShell home={false}>
      <JsonLd
        data={serviceSchema({
          name: 'Spreadsheet to web app development',
          description,
          path: SPREADSHEET_SERVICE_PATH,
        })}
      />
      <article className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 pt-10 sm:pt-16 pb-16 sm:pb-24">
        <h1
          className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15] mb-6 text-balance"
          style={strong}
        >
          Turn your spreadsheet into a web app
        </h1>
        <p className="text-lg sm:text-xl leading-relaxed" style={muted}>
          When several people run a business process from one Excel file or Google Sheet, a single wrong edit can break
          it for everyone. I replace that sheet with a simple web app built around how you already work. You get a fixed
          quote before I start, and you own the code and the data.
        </p>
        <div className="mt-8">
          <AuditButton />
          <p className="mt-3 text-sm" style={{ color: 'var(--text-faint)' }}>
            Free · 60-minute call and a written report · no obligation
          </p>
        </div>

        <H2>Do you need a web app?</H2>
        <p className="text-base sm:text-lg leading-relaxed mb-6" style={muted}>
          Not always. These are the three choices, and the audit tells you which one fits.
        </p>
        <dl className="rounded-2xl border divide-y divide-[var(--border)]" style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}>
          {options.map(([title, body]) => (
            <div key={title} className="p-5 sm:p-6 sm:grid sm:grid-cols-[170px_1fr] sm:gap-6">
              <dt className="font-semibold mb-1" style={strong}>
                {title}
              </dt>
              <dd className="text-base leading-relaxed" style={muted}>
                {body}
              </dd>
            </div>
          ))}
        </dl>

        <H2>What changes when the sheet becomes an app</H2>
        <ul className="space-y-3 pl-5 list-disc marker:text-[var(--amber)] text-base sm:text-lg leading-relaxed" style={muted}>
          {gains.map(([title, body]) => (
            <li key={title}>
              <strong style={strong}>{title}</strong> {body}
            </li>
          ))}
        </ul>

        <H2>Example: a 27-tab Google Sheet, rebuilt</H2>
        <Link href={KOI_PATH} className="block relative w-full aspect-video rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
          <Image
            src={KOI_TILE}
            alt="The koi importer’s web app, shown with customer names changed"
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover"
          />
        </Link>
        <p className="mt-5 text-base sm:text-lg leading-relaxed" style={muted}>
          A koi importer in Hawaii ran purchasing, shipping and invoicing from one Google Sheet with 27 tabs. One staff
          edit broke the shipping list and invoices the day before paperwork was due. The web app that replaced it went
          live in October 2025, and the owner’s assistant can now prepare shipping paperwork without touching prices.
        </p>
        <p className="mt-4 text-base sm:text-lg leading-relaxed" style={muted}>
          Read the{' '}
          <Link href={KOI_PATH} className={linkClass} style={strong}>
            koi importer case study
          </Link>
          , or see how{' '}
          <Link href={CASE_STUDY_PATH} className={linkClass} style={strong}>
            one ordering app is replacing three restaurant spreadsheets
          </Link>
          .
        </p>

        <H2>How the switch works</H2>
        <ol className="space-y-5">
          {steps.map(([title, body], i) => (
            <li key={title} className="flex gap-4">
              <span
                className="h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-sm font-mono font-semibold"
                style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <p className="text-base sm:text-lg leading-relaxed" style={muted}>
                <strong style={strong}>{title}.</strong> {body}
              </p>
            </li>
          ))}
        </ol>

        <H2>What affects the price</H2>
        <p className="text-base sm:text-lg leading-relaxed mb-4" style={muted}>
          Every project is quoted on its own. These are the things that make one bigger than another:
        </p>
        <ul className="space-y-3 pl-5 list-disc marker:text-[var(--amber)] text-base sm:text-lg leading-relaxed" style={muted}>
          {priceFactors.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <H2>Common questions</H2>
        <div className="space-y-7">
          {faqs.map(([q, a]) => (
            <div key={q}>
              <h3 className="text-lg font-serif font-bold mb-1.5" style={strong}>
                {q}
              </h3>
              <p className="text-base sm:text-lg leading-relaxed" style={muted}>
                {a}
              </p>
            </div>
          ))}
        </div>
      </article>
      <AuditSection source="service-spreadsheet-to-web-app" />
    </PageShell>
  );
}
