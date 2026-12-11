import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import { Section, SectionHeader } from './ui';
import CaseStudyMedia from './CaseStudyMedia';
import { CASE_STUDY_PATH } from '../../lib/site';

export default function CaseStudyTeaser() {
  return (
    <Section id="case-study" labelledBy="case-study-title">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div>
          <SectionHeader
            id="case-study-title"
            eyebrow="Case study"
            align="left"
            title="Three restaurants, one ordering app"
            intro="A restaurant group ordered from three copies of the same Google Sheet, and some orders never reached their suppliers, so I replaced all three with one app the owner runs himself."
          />
          <Link
            href={CASE_STUDY_PATH}
            className="-mt-4 inline-flex items-center gap-2 font-semibold underline underline-offset-4 decoration-[var(--amber)] py-2"
            style={{ color: 'var(--text)' }}
          >
            Read the full case study
            <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
          </Link>
        </div>
        <Link href={CASE_STUDY_PATH} aria-label="Open the restaurant ordering case study" className="block rounded-2xl">
          <CaseStudyMedia mode="poster" />
        </Link>
      </div>
    </Section>
  );
}
