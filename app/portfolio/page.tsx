import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowRight, LuFileText, LuGithub, LuLinkedin } from 'react-icons/lu';
import PageShell from '../components/site/PageShell';
import { Eyebrow } from '../components/site/ui';
import { projects } from '../api/projects/projects';
import { ASBESTOS_PATH, CASE_STUDY_PATH, EWA_PATH, FIELD_SAFETY_PATH, KOI_PATH, RESUME_PATH } from '../lib/site';

export const metadata: Metadata = {
  title: 'Portfolio | Sahiru Wijesinghe, Software Engineer',
  description:
    'Software Engineer at Sysco Labs. Computer Science and Engineering (First Class), University of Moratuwa. Experience, projects, publications and résumé.',
  alternates: { canonical: '/portfolio' },
  openGraph: {
    title: 'Sahiru Wijesinghe: Software Engineer portfolio',
    description: 'Experience, projects, publications and résumé.',
    url: '/portfolio',
    type: 'profile',
    images: ['/opengraph-image.png'],
  },
};

// All facts and figures below come from the résumé (public/Sahiru 1.2.1.pdf).
const experience = [
  {
    period: 'Jun 2025 – Present',
    role: 'Software Engineer (SWMS)',
    org: 'Sysco Labs',
    body: 'Build and integrate SIGMA and BlueYonder warehouse interfaces: data mapping, staging workflows and status management. Unit and end-to-end tests, automated purge and archival, Bash utilities, DR runbooks and database performance work.',
    tech: ['Spring Boot', 'Kafka', 'PostgreSQL', 'PL/pgSQL', 'JUnit', 'Cypress', 'Bash'],
  },
  {
    period: 'Nov 2023 – May 2024',
    role: 'Intern Software Engineer (Platform Engineering)',
    org: 'GTN Technologies',
    body: 'Infrastructure automation and security for fintech platforms. Static code analysis in CI, automated DAST with OWASP ZAP, Cloud Custodian cost policies, modular Terraform and DORA metrics in Datadog. Cut AMI build times by 62.5% with Packer optimizations.',
    tech: ['AWS', 'Terraform', 'Packer', 'Cloud Custodian', 'OWASP ZAP', 'Datadog'],
  },
  {
    period: 'Oct 2019 – Present',
    role: 'Freelance Developer',
    org: 'Fiverr and Upwork',
    body: '700+ projects in web development, scripting and automation, mostly spreadsheets and business workflows.',
    tech: ['Python', 'JavaScript', 'Google Apps Script', 'VBA', 'Next.js'],
  },
  {
    period: 'Sep 2019 – Jan 2020',
    role: 'Project Associate',
    org: 'Innodata Lanka',
    body: 'XML markup for UK standards documents, automating key steps with regex, markup tools and Python.',
    tech: ['Python', 'Regex', 'XML'],
  },
];

const skills: [string, string][] = [
  ['Languages', 'TypeScript, JavaScript, Python, Java, Bash, C++, VBA, Apps Script'],
  ['Web', 'React, Next.js, NestJS, Express, FastAPI, Spring Boot'],
  ['Data', 'PostgreSQL, MySQL, Prisma, Redis, DynamoDB, Firestore, Neo4j, Kafka'],
  ['Cloud and DevOps', 'AWS, Docker, Terraform, Packer, Ansible, GitHub Actions, GitLab CI, Jenkins'],
  ['Security and observability', 'OWASP ZAP, Cloud Custodian, Datadog'],
];

const highlights = [
  'IEEEXtreme 16.0: 9th in Sri Lanka, global rank 220 of around 3,000 teams',
  'Bashaway 2022 (SLIIT FOSS Community): winners of the inter-university scripting and automation competition',
  'Code Squad V3.0 (University of Sri Jayewardenepura): second runners-up',
  'AWS Cloud Technical Essentials certificate',
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl sm:text-3xl font-serif font-bold tracking-tight mb-6" style={{ color: 'var(--text)' }}>
      {children}
    </h2>
  );
}

const card = { background: 'var(--bg-card)', borderColor: 'var(--border)' } as const;
const chip = { background: 'var(--bg-muted)', color: 'var(--text-muted)', borderColor: 'var(--border)' } as const;

export default function PortfolioPage() {
  return (
    <PageShell home={false} hasAudit={false}>
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 pt-6 sm:pt-12 pb-20 space-y-16 sm:space-y-20">
        {/* Intro */}
        <header>
          <Eyebrow>Portfolio</Eyebrow>
          <h1
            className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15] mt-5 mb-5"
            style={{ color: 'var(--text)' }}
          >
            Sahiru Wijesinghe, Software Engineer
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            Software Engineer at Sysco Labs, with a First Class degree in Computer Science and Engineering from the
            University of Moratuwa. I work across backend services, cloud infrastructure and the automation of
            business workflows.
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            {[
              { href: RESUME_PATH, label: 'Résumé (PDF)', icon: LuFileText },
              { href: 'https://github.com/sahiruw', label: 'GitHub', icon: LuGithub },
              { href: 'https://www.linkedin.com/in/sahiruw/', label: 'LinkedIn', icon: LuLinkedin },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors hover:border-[var(--amber)]"
                style={{ ...card, color: 'var(--text)' }}
              >
                <Icon aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
                {label}
              </a>
            ))}
          </div>
        </header>

        {/* Experience */}
        <section aria-labelledby="experience">
          <H2 id="experience">Experience</H2>
          <ol className="relative border-l pl-6 sm:pl-8 space-y-8" style={{ borderColor: 'var(--border)' }}>
            {experience.map((e) => (
              <li key={e.org + e.period} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-3 w-3 rounded-full ring-4 ring-[var(--bg)]"
                  style={{ background: 'var(--amber)' }}
                />
                <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--amber-text)' }}>
                  {e.period}
                </p>
                <h3 className="text-lg sm:text-xl font-serif font-bold mt-1" style={{ color: 'var(--text)' }}>
                  {e.role} · <span style={{ color: 'var(--text-muted)' }}>{e.org}</span>
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {e.body}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {e.tech.map((t) => (
                    <li key={t} className="text-xs font-mono px-2 py-0.5 rounded border" style={chip}>
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Selected work */}
        <section aria-labelledby="work">
          <H2 id="work">Selected work</H2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={CASE_STUDY_PATH}
              className="sm:col-span-2 p-6 rounded-2xl border-2 block transition-colors"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--amber)' }}
            >
              <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--amber-text)' }}>
                Case study · Freelance
              </p>
              <h3 className="text-xl font-serif font-bold mt-2" style={{ color: 'var(--text)' }}>
                One ordering app for a three-location restaurant group
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Replaced three copies of a script-driven Google Sheet with one app: roles per location, unit
                conversion, scheduled Slack count links and PDF purchase orders. Next.js, NestJS, Prisma, PostgreSQL.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                Read the case study <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
              </span>
            </Link>
            <Link
              href={ASBESTOS_PATH}
              className="sm:col-span-2 p-6 rounded-2xl border-2 block transition-colors"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--amber)' }}
            >
              <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--amber-text)' }}>
                Case study · Freelance
              </p>
              <h3 className="text-xl font-serif font-bold mt-2" style={{ color: 'var(--text)' }}>
                Asbestos survey reports, written on site
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                A phone form with in-form photos and material presets that fills a 30-page Word template and emails the
                PDF and DOCX in the background. Next.js, Google Sheets, Google Drive, Google Workspace automation.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                Read the case study <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
              </span>
            </Link>
            <Link
              href={FIELD_SAFETY_PATH}
              className="sm:col-span-2 p-6 rounded-2xl border-2 block transition-colors"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--amber)' }}
            >
              <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--amber-text)' }}>
                Case study · Freelance
              </p>
              <h3 className="text-xl font-serif font-bold mt-2" style={{ color: 'var(--text)' }}>
                Field safety forms for Robert Collins Company and Even Par Mine
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                MSHA pre-shift inspections, workplace exams and safety meetings that file their own PDFs and email alerts
                with photos. Google Forms, Sheets and Apps Script, then Next.js phone forms on Vercel.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                Read the case study <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
              </span>
            </Link>
            <Link
              href={KOI_PATH}
              className="sm:col-span-2 p-6 rounded-2xl border-2 block transition-colors"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--amber)' }}
            >
              <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--amber-text)' }}>
                Case study · Freelance
              </p>
              <h3 className="text-xl font-serif font-bold mt-2" style={{ color: 'var(--text)' }}>
                A koi importer’s 27-tab Google Sheet, rebuilt as a web app
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Bulk purchase upload, per-breeder shipping, invoices and packing lists in Excel, photo PDFs from Google
                Drive, and admin and assistant roles. Next.js, Supabase (PostgreSQL), Google Drive API.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                Read the case study <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
              </span>
            </Link>
            <Link
              href={EWA_PATH}
              className="sm:col-span-2 p-6 rounded-2xl border-2 block transition-colors"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--amber)' }}
            >
              <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--amber-text)' }}>
                Case study · AI automation
              </p>
              <h3 className="text-xl font-serif font-bold mt-2" style={{ color: 'var(--text)' }}>
                AI that reads about 1,000 utility bills a month
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Make.com scenarios that pick up bill PDFs from ten inboxes, extract 17 fields with AI, and write one
                spreadsheet tab per building with last month alongside. Make.com, Make AI Toolkit, Zoho Mail, WorkDrive and
                Sheet.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                Read the case study <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
              </span>
            </Link>
            {projects.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`} className="p-6 rounded-2xl border block" style={card}>
                <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-faint)' }}>
                  {p.category}
                </p>
                <h3 className="text-lg font-serif font-bold mt-2" style={{ color: 'var(--text)' }}>
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {p.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Education, publication, highlights */}
        <section aria-labelledby="education" className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <H2 id="education">Education</H2>
            <h3 className="font-serif font-bold text-lg" style={{ color: 'var(--text)' }}>
              BSc Engineering (Hons), Computer Science and Engineering
            </h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              University of Moratuwa · 2021 – 2025
            </p>
            <ul className="mt-3 space-y-1.5 text-sm list-disc pl-5 marker:text-[var(--amber)]" style={{ color: 'var(--text-muted)' }}>
              <li>First Class, CGPA 3.73</li>
              <li>Dean’s List, semesters 2, 6, 7 and 8</li>
              <li>Minor in Mathematics</li>
            </ul>

            <h3 className="font-serif font-bold text-lg mt-8" style={{ color: 'var(--text)' }}>
              Publication
            </h3>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              S. P. Wijesinghe, K. R. Gimhan, M. A. T. Sahassaka and I. Perera,{' '}
              <a
                href="https://doi.org/10.1109/MERCon67903.2025.11217057"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
                style={{ color: 'var(--text)' }}
              >
                “Intent Classification for Automated Software Deployment Plan Generation: A Transformer-Based
                Approach”
              </a>
              , MERCon 2025, IEEE.
            </p>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight mb-6" style={{ color: 'var(--text)' }}>
              Highlights
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed list-disc pl-5 marker:text-[var(--amber)]" style={{ color: 'var(--text-muted)' }}>
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section aria-labelledby="skills">
          <H2 id="skills">Skills</H2>
          <dl className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            {skills.map(([k, v], i) => (
              <div
                key={k}
                className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-1 sm:gap-4 px-5 py-4"
                style={{ background: i % 2 ? 'var(--bg-muted)' : 'var(--bg-card)', borderTop: i ? '1px solid var(--border)' : undefined }}
              >
                <dt className="text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold" style={{ color: 'var(--amber-text)' }}>
                  {k}
                </dt>
                <dd className="text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Gentle bridge to the business offer */}
        <aside className="p-6 sm:p-8 rounded-3xl border text-center" style={card}>
          <p className="text-lg font-serif font-bold" style={{ color: 'var(--text)' }}>
            Running a business on spreadsheets that keep breaking?
          </p>
          <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
            I also help businesses fix or replace them. Every project starts with a free audit and a fixed quote.
          </p>
          <Link
            href="/#audit"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 decoration-[var(--amber)]"
            style={{ color: 'var(--text)' }}
          >
            See how the workflow audit works <LuArrowRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
          </Link>
        </aside>
      </div>
    </PageShell>
  );
}
