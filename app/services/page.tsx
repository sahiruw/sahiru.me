import type { Metadata } from 'next';
import PageShell from '../components/site/PageShell';
import Hero from '../components/site/Hero';
import Problems from '../components/site/Problems';
import CaseStudyTeaser from '../components/site/CaseStudyTeaser';
import Reviews from '../components/site/Reviews';
import HowItWorks from '../components/site/HowItWorks';
import HowIWork from '../components/site/HowIWork';
import AboutShort from '../components/site/AboutShort';
import FAQ from '../components/FAQ';
import AuditSection from '../components/site/AuditSection';
import JsonLd from '../components/site/JsonLd';
import { servicesPageSchema } from '../lib/schema';
import { SERVICES_PATH } from '../lib/site';

export const metadata: Metadata = {
  title: 'Spreadsheet to web app developer | Sahiru Wijesinghe',
  description:
    'Freelance developer replacing Excel and Google Sheets systems with web apps, and adding AI automation for small businesses. Start with a free workflow audit.',
  alternates: { canonical: SERVICES_PATH },
  openGraph: {
    title: 'Your operations run on spreadsheets that keep breaking.',
    description:
      'Sahiru Wijesinghe replaces fragile spreadsheet workflows with systems your team can rely on. Start with a workflow audit.',
    url: SERVICES_PATH,
    type: 'website',
  },
};

export default function ServicesPage() {
  return (
    <PageShell services>
      <JsonLd data={servicesPageSchema()} />
      <Hero />
      <Problems />
      <CaseStudyTeaser />
      <HowItWorks />
      <HowIWork />
      <AboutShort />
      <Reviews />
      <FAQ />
      <AuditSection source="services" muted={false} />
    </PageShell>
  );
}
