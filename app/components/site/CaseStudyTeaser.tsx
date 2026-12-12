import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight, LuPlay } from 'react-icons/lu';
import { Section, SectionHeader } from './ui';
import CaseStudyMedia from './CaseStudyMedia';
import { ASBESTOS_PATH, ASBESTOS_TILE, CASE_STUDY_PATH, EWA_PATH, EWA_TILE, FIELD_SAFETY_PATH, FIELD_SAFETY_TILE, KOI_PATH, KOI_TILE } from '../../lib/site';

function ReadMore({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="-mt-4 inline-flex items-center gap-2 font-semibold underline underline-offset-4 decoration-[var(--amber)] py-2"
      style={{ color: 'var(--text)' }}
    >
      {children}
      <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
    </Link>
  );
}

export default function CaseStudyTeaser() {
  return (
    <Section id="case-study" labelledBy="case-study-title">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <SectionHeader
            id="case-study-title"
            eyebrow="Case study 01"
            align="left"
            title="Three restaurants, one ordering app"
            intro="A restaurant group ordered from three copies of the same Google Sheet, and some orders never reached their suppliers, so I replaced all three with one app the owner runs himself."
          />
          <ReadMore href={CASE_STUDY_PATH}>Read the full case study</ReadMore>
        </div>
        <Link href={CASE_STUDY_PATH} aria-label="Open the restaurant ordering case study" className="block rounded-2xl">
          <CaseStudyMedia mode="poster" />
        </Link>
      </div>

      <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="lg:order-2">
          <SectionHeader
            id="case-study-2-title"
            eyebrow="Case study 02"
            align="left"
            title="Asbestos survey reports, written on site"
            intro="A surveyor kept notes in a notebook and typed every Word report at home. Now he fills in one form on his phone, and the finished 30-page report arrives by email as a PDF and an editable Word file."
          />
          <ReadMore href={ASBESTOS_PATH}>Read the full case study</ReadMore>
        </div>
        <Link
          href={ASBESTOS_PATH}
          aria-label="Open the asbestos survey reports case study"
          className="lg:order-1 block rounded-2xl relative w-full aspect-video border overflow-hidden group"
          style={{ borderColor: 'var(--border)' }}
        >
          <Image
            src={ASBESTOS_TILE}
            alt="The survey form on a phone, shown with made-up data"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute bottom-3 right-3">
            <span
              className="h-12 w-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110"
              style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
            >
              <LuPlay className="h-5 w-5 ml-0.5" />
            </span>
          </span>
          <span
            className="absolute bottom-3 left-3 font-mono text-[11px] px-2 py-1 rounded-md border"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            1-min walkthrough · made-up data
          </span>
        </Link>
      </div>

      <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <SectionHeader
            id="case-study-3-title"
            eyebrow="Case study 03"
            align="left"
            title="Field safety forms for a quarry contractor"
            intro="Robert Collins Company’s crews scan a QR code on each machine. Inspections, workplace exams and safety meetings now file their own PDFs and email the right supervisor, with photos. Then I built the same system for a second company, Even Par Mine."
          />
          <ReadMore href={FIELD_SAFETY_PATH}>Read the full case study</ReadMore>
        </div>
        <Link
          href={FIELD_SAFETY_PATH}
          aria-label="Open the field safety forms case study"
          className="block rounded-2xl relative w-full aspect-video border overflow-hidden group"
          style={{ borderColor: 'var(--border)' }}
        >
          <Image
            src={FIELD_SAFETY_TILE}
            alt="The pre-shift inspection form on a phone, with made-up entries"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute bottom-3 right-3">
            <span
              className="h-12 w-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110"
              style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
            >
              <LuPlay className="h-5 w-5 ml-0.5" />
            </span>
          </span>
          <span
            className="absolute bottom-3 left-3 font-mono text-[11px] px-2 py-1 rounded-md border"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            1-min walkthrough · made-up entries
          </span>
        </Link>
      </div>
      <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="lg:order-2">
          <SectionHeader
            id="case-study-4-title"
            eyebrow="Case study 04"
            align="left"
            title="A koi importer’s spreadsheet, rebuilt as an app"
            intro="Purchases from breeders in Japan, shipping to buyers in the US, all in one 27-tab Google Sheet that broke whenever someone edited the wrong cell. Now it’s a web app, and the owner’s assistant can use it without touching prices."
          />
          <ReadMore href={KOI_PATH}>Read the full case study</ReadMore>
        </div>
        <Link
          href={KOI_PATH}
          aria-label="Open the koi import system case study"
          className="lg:order-1 block rounded-2xl relative w-full aspect-video border overflow-hidden group"
          style={{ borderColor: 'var(--border)' }}
        >
          <Image
            src={KOI_TILE}
            alt="A printable koi photo sheet made by the app"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute bottom-3 right-3">
            <span
              className="h-12 w-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110"
              style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
            >
              <LuPlay className="h-5 w-5 ml-0.5" />
            </span>
          </span>
          <span
            className="absolute bottom-3 left-3 font-mono text-[11px] px-2 py-1 rounded-md border"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            1-min walkthrough · names changed
          </span>
        </Link>
      </div>
      <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <SectionHeader
            id="case-study-5-title"
            eyebrow="Case study 05 · AI automation"
            align="left"
            title="About 1,000 utility bills a month, read by AI"
            intro="A property management company typed every electricity and water bill PDF into Excel. Now a Make.com automation reads them with AI, writes one tab per building with last month alongside, and emails the team the link."
          />
          <ReadMore href={EWA_PATH}>Read the full case study</ReadMore>
        </div>
        <Link
          href={EWA_PATH}
          aria-label="Open the AI utility bill reading case study"
          className="block rounded-2xl relative w-full aspect-video border overflow-hidden group"
          style={{ borderColor: 'var(--border)' }}
        >
          <Image
            src={EWA_TILE}
            alt="The AI step that pulls 17 fields out of each bill, in Make.com"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute bottom-3 right-3">
            <span
              className="h-12 w-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110"
              style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
            >
              <LuPlay className="h-5 w-5 ml-0.5" />
            </span>
          </span>
          <span
            className="absolute bottom-3 left-3 font-mono text-[11px] px-2 py-1 rounded-md border"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            1-min walkthrough · live Make.com scenario
          </span>
        </Link>
      </div>
    </Section>
  );
}
