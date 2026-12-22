import { Section, SectionHeader } from './ui';
import CaseStudyCards from './CaseStudyCards';

export default function CaseStudyTeaser() {
  return (
    <Section id="case-study" labelledBy="case-study-title">
      <SectionHeader
        id="case-study-title"
        title="What I’ve built for other businesses"
        intro="Each one has a short video walkthrough."
      />
      <CaseStudyCards heading="h3" />
    </Section>
  );
}
