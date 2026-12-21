import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import Link from 'next/link';
import { LuFileText, LuGithub, LuLinkedin } from 'react-icons/lu';
import PageShell from './components/site/PageShell';
import JsonLd from './components/site/JsonLd';
import CrateStage from './components/home/CrateStage';
import { projects } from './api/projects/projects';
import { homeSchema } from './lib/schema';
import { ASBESTOS_PATH, CASE_STUDY_PATH, EWA_PATH, FIELD_SAFETY_PATH, GITHUB_URL, KOI_PATH, LINKEDIN_URL, RESUME_PATH, SERVICES_PATH } from './lib/site';
import './home.css';

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', axes: ['wdth'] });

export const metadata: Metadata = {
  title: 'Sahiru Wijesinghe | Software Engineer',
  description:
    'Software Engineer at Sysco Labs. Computer Science and Engineering (First Class), University of Moratuwa. Experience, projects, publications and résumé.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Sahiru Wijesinghe, Software Engineer',
    description: 'Experience, projects, publications and résumé.',
    url: '/',
    type: 'profile',
  },
};

// All facts and figures below come from the résumé (public/Sahiru-Wijesinghe-CV.pdf),
// except the APIC role, which Sahiru described in December 2026.
// Each scene is what the 3D crates build while that job is on screen.
const experience = [
  {
    period: 'May 2026 – Present',
    role: 'Software Engineer (APIC)',
    org: 'Sysco Labs',
    scene: 'gateway',
    body: 'Part of the team that manages the Apigee API gateway and the components around it: a Go CLI for API lifecycle management, Spring Boot services that support the CLI and handle authorization, and Drupal developer portals. I work on the platform’s EU expansion.',
    tech: ['Apigee', 'Go', 'Spring Boot', 'Drupal'],
  },
  {
    period: 'Jun 2025 – Apr 2026',
    role: 'Software Engineer (SWMS)',
    org: 'Sysco Labs',
    scene: 'warehouse',
    body: 'Built and integrated SIGMA and BlueYonder warehouse interfaces: data mapping, staging workflows and status management. Unit and end-to-end tests, automated purge and archival, Bash utilities, DR runbooks and database performance work.',
    tech: ['Spring Boot', 'Kafka', 'PostgreSQL', 'PL/pgSQL', 'JUnit', 'Cypress', 'Bash'],
  },
  {
    period: 'Nov 2023 – May 2024',
    role: 'Intern Software Engineer (Platform Engineering)',
    org: 'GTN Technologies',
    scene: 'builds',
    note: 'AMI build time before and after',
    body: 'Infrastructure automation and security for fintech platforms. Static code analysis in CI, automated DAST with OWASP ZAP, Cloud Custodian cost policies, modular Terraform and DORA metrics in Datadog. Cut AMI build times by 62.5% with Packer optimizations.',
    tech: ['AWS', 'Terraform', 'Packer', 'Cloud Custodian', 'OWASP ZAP', 'Datadog'],
  },
  {
    period: 'Oct 2019 – Present',
    role: 'Freelance Developer',
    org: 'Fiverr and Upwork',
    scene: 'sheet',
    body: '700+ projects in web development, scripting and automation, mostly spreadsheets and business workflows.',
    tech: ['Python', 'JavaScript', 'Google Apps Script', 'VBA', 'Next.js'],
  },
  {
    period: 'Sep 2019 – Jan 2020',
    role: 'Project Associate',
    org: 'Innodata Lanka',
    scene: 'markup',
    body: 'XML markup for UK standards documents, automating key steps with regex, markup tools and Python.',
    tech: ['Python', 'Regex', 'XML'],
  },
];

const caseStudies = [
  {
    href: CASE_STUDY_PATH,
    label: 'Case study, freelance',
    title: 'One ordering app for a three-location restaurant group',
    body: 'Replaced three copies of a script-driven Google Sheet with one app: roles per location, unit conversion, scheduled Slack count links and PDF purchase orders. Next.js, NestJS, Prisma, PostgreSQL.',
  },
  {
    href: ASBESTOS_PATH,
    label: 'Case study, freelance',
    title: 'Asbestos survey reports, written on site',
    body: 'A phone form with in-form photos and material presets that fills a 30-page Word template and emails the PDF and DOCX in the background. Next.js, Google Sheets, Google Drive, Google Workspace automation.',
  },
  {
    href: FIELD_SAFETY_PATH,
    label: 'Case study, freelance',
    title: 'Field safety forms for Robert Collins Company and Even Par Mine',
    body: 'MSHA pre-shift inspections, workplace exams and safety meetings that file their own PDFs and email alerts with photos. Google Forms, Sheets and Apps Script, then Next.js phone forms on Vercel.',
  },
  {
    href: KOI_PATH,
    label: 'Case study, freelance',
    title: 'A koi importer’s 27-tab Google Sheet, rebuilt as a web app',
    body: 'Bulk purchase upload, per-breeder shipping, invoices and packing lists in Excel, photo PDFs from Google Drive, and admin and assistant roles. Next.js, Supabase (PostgreSQL), Google Drive API.',
  },
  {
    href: EWA_PATH,
    label: 'Case study, AI automation',
    title: 'AI that reads about 1,000 utility bills a month',
    body: 'Make.com scenarios that pick up bill PDFs from ten inboxes, extract 17 fields with AI, and write one spreadsheet tab per building with last month alongside. Make.com, Make AI Toolkit, Zoho Mail, WorkDrive and Sheet.',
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

// The colour of each project crate and each stack of skills.
const crateColors = ['c-blue', 'c-yellow', 'c-red', 'c-white', 'c-ink'];
const stackColors = ['c-yellow', 'c-blue', 'c-white', 'c-red', 'c-ink'];

export default function Home() {
  return (
    <PageShell home className={`home-world ${archivo.variable}`}>
      <JsonLd data={homeSchema()} />

      <CrateStage>
        <header className="hero home-wide" data-scene="name">
          <div className="hero-text">
            <h1>
              <span>Sahiru Wijesinghe, </span>
              <span>Software Engineer</span>
            </h1>
            <div className="hero-side">
              <p>
                Software Engineer at Sysco Labs, with a First Class degree in Computer Science and Engineering from the
                University of Moratuwa. I work across backend services, cloud infrastructure and the automation of
                business workflows.
              </p>
              <div className="hero-links">
                {[
                  { href: RESUME_PATH, label: 'Résumé (PDF)', icon: LuFileText },
                  { href: GITHUB_URL, label: 'GitHub', icon: LuGithub },
                  { href: LINKEDIN_URL, label: 'LinkedIn', icon: LuLinkedin },
                ].map(({ href, label, icon: Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                    <Icon aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </header>

        <section aria-labelledby="experience" className="jobs">
          <h2 id="experience" className="home-wide">
            Experience
          </h2>
          <ol>
            {experience.map((e) => (
              <li key={e.scene} className="job home-wide" data-scene={e.scene}>
                <div className="job-text">
                  <p className="job-when">{e.period}</p>
                  <h3>{e.role}</h3>
                  <p className="job-org">{e.org}</p>
                  <p className="job-body">{e.body}</p>
                  <ul className="job-tech" aria-label="Technologies">
                    {e.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                {e.note && <p className="scene-note">{e.note}</p>}
              </li>
            ))}
          </ol>
        </section>
      </CrateStage>

      <div className="relative home-wide pt-20 sm:pt-32 pb-20 space-y-24 sm:space-y-36">
        <section aria-labelledby="work">
          <h2 id="work">Selected work</h2>
          <ul className="crates">
            {projects.map((p, i) => (
              <li key={p.id}>
                <Link href={`/projects/${p.id}`} className={`crate ${crateColors[i % crateColors.length]}`}>
                  <p className="kind">{p.category}</p>
                  <h3>{p.title}</h3>
                  <p>{p.shortDescription}</p>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="rows">
            {caseStudies.map((c) => (
              <li key={c.href}>
                <Link href={c.href}>
                  <div>
                    <p>{c.label}</p>
                    <h3>{c.title}</h3>
                  </div>
                  <p>{c.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="skills">
          <h2 id="skills">Skills</h2>
          <ul className="stacks">
            {skills.map(([kind, items], i) => (
              <li key={kind} className={`stack ${stackColors[i]}`}>
                <h3>{kind}</h3>
                <ul>
                  {items.split(', ').map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-20 text-lg leading-relaxed">
          <section aria-labelledby="education">
            <h2 id="education">Education</h2>
            <h3 className="mt-8 text-2xl leading-tight">BSc Engineering (Hons), Computer Science and Engineering</h3>
            <p className="mt-2">University of Moratuwa, 2021 – 2025</p>
            <ul className="mt-4 space-y-1.5 list-disc pl-5 marker:text-[var(--amber)]" style={{ color: 'var(--text-muted)' }}>
              <li>First Class, CGPA 3.73</li>
              <li>Dean’s List, semesters 2, 6, 7 and 8</li>
              <li>Minor in Mathematics</li>
            </ul>
            <h3 className="mt-10 text-2xl leading-tight">Publication</h3>
            <p className="mt-2" style={{ color: 'var(--text-muted)' }}>
              S. P. Wijesinghe, K. R. Gimhan, M. A. T. Sahassaka and I. Perera,{' '}
              <a
                href="https://doi.org/10.1109/MERCon67903.2025.11217057"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
                style={{ color: 'var(--text)' }}
              >
                “Intent Classification for Automated Software Deployment Plan Generation: A Transformer-Based Approach”
              </a>
              , MERCon 2025, IEEE.
            </p>
          </section>
          <section aria-labelledby="highlights">
            <h2 id="highlights">Highlights</h2>
            <ul className="mt-8 space-y-4 list-disc pl-5 marker:text-[var(--amber)]" style={{ color: 'var(--text-muted)' }}>
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Quiet pointer to the freelance page. The id keeps old /#audit links landing somewhere useful. */}
        <p id="audit" className="scroll-mt-24" style={{ color: 'var(--text-muted)' }}>
          I also take on some freelance work, mostly replacing spreadsheet workflows with web apps.{' '}
          <Link href={SERVICES_PATH} className="underline underline-offset-4" style={{ color: 'var(--text)' }}>
            About my freelance services
          </Link>
          .
        </p>
      </div>
    </PageShell>
  );
}
