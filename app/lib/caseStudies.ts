import {
  ASBESTOS_MEDIA, ASBESTOS_PATH, CASE_STUDY_PATH, EWA_MEDIA, EWA_PATH,
  FIELD_SAFETY_MEDIA, FIELD_SAFETY_PATH, KOI_MEDIA, KOI_PATH,
} from './site';

// One entry per case study. Drives the "At a glance" box, related work, the
// /work index, the sitemap, llms.txt and structured data. Every fact here must
// also be true of the case study page itself.
export type CaseStudy = {
  path: string;
  name: string;
  description: string;
  published: string;
  /** A framed screenshot with a clear background, shown on a crate of this colour. */
  screen: string;
  screenAlt: string;
  crate: string;
  video: { src: string; poster: string; name: string } | null;
  facts: [label: string, value: string][];
};

// Order matters: finished work with a result comes first.
export const CASE_STUDIES: CaseStudy[] = [
  {
    path: KOI_PATH,
    name: 'A koi importer’s spreadsheet, rebuilt as a web app',
    description:
      'A koi importer’s 27-tab Google Sheet for purchasing, shipping and invoicing, rebuilt as a web app the owner’s assistant can use safely.',
    published: '2026-12-12',
    screen: '/work/koi-export-screen.webp',
    screenAlt: 'A printable sheet of koi photos made by the app, with the buyers’ names blurred',
    crate: 'c-white',
    video: { src: KOI_MEDIA.src, poster: KOI_MEDIA.poster, name: 'KoiTrade web app walkthrough' },
    facts: [
      ['Client', 'Koi importer, Hawaii, US'],
      ['Problem', 'A 27-tab Google Sheet where one wrong edit broke the shipping list and invoices'],
      ['Built', 'KoiTrade, a web app for purchases, shipping, invoices and photo sheets'],
      ['Tools', 'Next.js, Supabase, PostgreSQL, Google Drive, Excel templates'],
      ['Timeline', 'Rebuild agreed in March 2025, live in October 2025'],
      ['Result', 'The assistant can prepare shipping paperwork without being able to change prices or koi records'],
    ],
  },
  {
    path: ASBESTOS_PATH,
    name: 'Asbestos survey reports written on site',
    description:
      'A UK asbestos surveyor fills in one form on his phone, and the finished 30-page report arrives by email as a PDF and a Word file.',
    published: '2026-12-12',
    screen: '/work/asbestos-reports-screen.webp',
    screenAlt: 'The email that arrives after a survey, with the finished report attached as a PDF and a Word file',
    crate: 'c-yellow',
    video: { src: ASBESTOS_MEDIA.src, poster: ASBESTOS_MEDIA.poster, name: 'Asbestos survey form and report walkthrough' },
    facts: [
      ['Client', 'Asbestos surveying firm, UK'],
      ['Problem', 'Every survey was written in a notebook on site, then typed into a 30-page Word report at home'],
      ['Built', 'A phone form that fills the firm’s own Word template and emails the report'],
      ['Tools', 'Next.js, Vercel, Google Sheets, Google Drive, Google Workspace automation'],
      ['Result', 'The PDF and Word report arrive by email about a minute after the form is submitted'],
    ],
  },
  {
    path: EWA_PATH,
    name: 'AI that reads about 1,000 utility bills a month',
    description:
      'A Make.com automation reads every electricity and water bill PDF with AI, writes one spreadsheet tab per building and adds last month’s total.',
    published: '2026-12-13',
    screen: '/work/ewa-bills-screen.webp',
    screenAlt: 'The finished spreadsheet, with a bill that more than doubled marked in red, using sample data',
    crate: 'c-ink',
    video: { src: EWA_MEDIA.src, poster: EWA_MEDIA.poster, name: 'Make.com utility bill automation walkthrough' },
    facts: [
      ['Client', 'Property management company, Bahrain'],
      ['Problem', 'Around 1,000 bill PDFs a month, across ten inboxes, typed into Excel by hand'],
      ['Built', 'A scheduled automation that reads 17 fields from each bill into a spreadsheet'],
      ['Tools', 'Make.com, Make AI Toolkit, Python, Zoho Mail, Zoho WorkDrive, Zoho Sheet'],
      ['Timeline', 'First property in August 2026, every property by October 2026'],
      ['Result', 'Bills are read every month without typing, with last month’s total beside each one'],
    ],
  },
  {
    path: FIELD_SAFETY_PATH,
    name: 'Field safety forms for a quarry contractor',
    description:
      'Crews scan a QR code on each machine and fill in a form. Inspections, workplace exams and safety meetings file their own PDFs and email the right supervisor.',
    published: '2026-12-12',
    screen: '/work/field-safety-forms-screen.webp',
    screenAlt: 'A pre-shift inspection on a phone, each check marked Good, Bad or N/A, with made-up entries',
    crate: 'c-red',
    video: { src: FIELD_SAFETY_MEDIA.src, poster: FIELD_SAFETY_MEDIA.poster, name: 'Field safety forms walkthrough' },
    facts: [
      ['Client', 'Robert Collins Company, a quarry and mine contractor, then Even Par Mine'],
      ['Problem', 'Workplace exam PDFs were forwarded by hand, and photos needed a Google sign-in'],
      ['Built', 'QR-code phone forms that create, file and email their own PDFs'],
      ['Tools', 'Google Forms, Google Sheets, Apps Script, Next.js, Vercel'],
      ['Timeline', 'In use since 2025. The second company’s forms took under a month'],
      ['Result', 'Every submission becomes a filed PDF, and anything marked Bad sends an alert with photos'],
    ],
  },
  {
    path: CASE_STUDY_PATH,
    name: 'One ordering app for three restaurants',
    description:
      'A restaurant group ordered from three copies of one Google Sheet, and some orders never reached suppliers. One app replaces all three.',
    published: '2026-12-12',
    screen: '/work/restaurant-ordering-screen.webp',
    screenAlt: 'The manager’s order screen: counted stock, par level and the suggested order for each item, with made-up data',
    crate: 'c-blue',
    video: null,
    facts: [
      ['Client', 'Restaurant group with three locations, San Diego area, US'],
      ['Problem', 'Three linked Google Sheets marked orders as sent that some vendors never received'],
      ['Built', 'One web app for counting stock on a phone and sending each vendor a PDF order'],
      ['Status', 'In final testing, going live one restaurant at a time'],
    ],
  },
];

export function getCaseStudy(path: string): CaseStudy {
  const study = CASE_STUDIES.find((s) => s.path === path);
  if (!study) throw new Error(`No case study for ${path}`);
  return study;
}
