import type { Metadata } from 'next';
import PageShell from './components/site/PageShell';
import Hero from './components/site/Hero';
import Problems from './components/site/Problems';
import CaseStudyTeaser from './components/site/CaseStudyTeaser';
import Reviews from './components/site/Reviews';
import HowItWorks from './components/site/HowItWorks';
import HowIWork from './components/site/HowIWork';
import AboutShort from './components/site/AboutShort';
import FAQ from './components/FAQ';
import AuditSection from './components/site/AuditSection';

export const metadata: Metadata = {
  title: 'Sahiru Wijesinghe: replace the spreadsheets that keep breaking',
  description:
    'I fix or replace the spreadsheets, Google Sheets scripts and manual handoffs your operations run on. Start with a free workflow audit and a fixed quote.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Your operations run on spreadsheets that keep breaking.',
    description:
      'Sahiru Wijesinghe replaces fragile spreadsheet workflows with systems your team can rely on. Start with a workflow audit.',
    url: '/',
    type: 'website',
  },
};

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Problems />
      <CaseStudyTeaser />
      <HowItWorks />
      <HowIWork />
      <AboutShort />
      <Reviews />
      <FAQ />
      <AuditSection source="home" muted={false} />
    </PageShell>
  );
}
