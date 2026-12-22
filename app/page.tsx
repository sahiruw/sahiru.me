import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LuFileText, LuGithub, LuLinkedin, LuMail } from 'react-icons/lu';
import PageShell from './components/site/PageShell';
import JsonLd from './components/site/JsonLd';
import CrateStage from './components/home/CrateStage';
import ProjectCards from './components/site/ProjectCards';
import { getCaseStudy } from './lib/caseStudies';
import { homeSchema } from './lib/schema';
import { CASE_STUDY_PATH, EMAIL, EWA_PATH, GITHUB_URL, KOI_PATH, LINKEDIN_URL, RESUME_PATH, SERVICES_PATH } from './lib/site';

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
    points: [
      'I work on the EU expansion of the company’s API platform, built around the Apigee gateway.',
      'My team runs the gateway, a Go CLI for managing APIs through their lifecycle, the Spring Boot services behind that CLI and authorization, and the Drupal developer portals.',
    ],
    tech: ['Apigee', 'Go', 'Spring Boot', 'Drupal'],
  },
  {
    period: 'Jun 2025 – Apr 2026',
    role: 'Software Engineer (SWMS)',
    org: 'Sysco Labs',
    scene: 'warehouse',
    points: [
      'Built the interfaces that connect Sysco’s warehouse system to SIGMA and Blue Yonder, with Spring Boot, Kafka and PostgreSQL.',
      'Developed REST endpoints and improved how interface data is reprocessed concurrently.',
      'Automated the purge and archival of staging data, and tested with JUnit and Cypress.',
    ],
    tech: ['Spring Boot', 'Kafka', 'PostgreSQL', 'PL/pgSQL', 'JUnit', 'Cypress', 'Bash'],
  },
  {
    period: 'Nov 2023 – May 2024',
    role: 'Intern Software Engineer (Platform Engineering)',
    org: 'GTN Technologies',
    scene: 'builds',
    // Shown under the crates for as long as this scene is up.
    note: 'AMI build time before and after',
    points: [
      'Cut AMI build times by 62.5% by optimizing Packer builds for a fintech platform.',
      'Automated AWS cleanup with Cloud Custodian and Python.',
      'Added static analysis and OWASP ZAP security tests to CI.',
      'Split Terraform into reusable modules and set up DORA metrics in Datadog.',
    ],
    tech: ['AWS', 'Terraform', 'Packer', 'Cloud Custodian', 'GitLab CI/CD', 'OWASP ZAP', 'Datadog'],
  },
  {
    period: 'Oct 2019 – Present',
    role: 'Freelance Developer',
    org: 'Fiverr and Upwork',
    scene: 'sheet',
    points: [
      'Delivered 700+ projects for clients abroad: web apps, scripts and automations that replace manual work in spreadsheets, email and documents.',
      'Built an automation that reads about 1,000 utility bills a month with AI, from ten inboxes.',
    ],
    tech: ['Python', 'JavaScript', 'Google Apps Script', 'VBA', 'Next.js'],
  },
  {
    period: 'Sep 2019 – Jan 2020',
    role: 'Project Associate',
    org: 'Innodata Lanka',
    scene: 'markup',
    points: [
      'Automated key steps of an XML markup project for UK standards documents with Python and regex.',
    ],
    tech: ['Python', 'Regex', 'XML'],
  },
];

// The home page shows only the strongest work. Everything else is on /projects and /work.
const featuredProjects = [2, 3, 4];

// Written for engineers: how each client system was built. Names and pictures come from lib/caseStudies.
const builtWith: Record<string, string> = {
  [KOI_PATH]:
    'Bulk purchase upload, per-breeder shipping, invoices in Excel, photo PDFs, and admin and assistant roles. Next.js, Supabase (PostgreSQL), Google Drive API.',
  [CASE_STUDY_PATH]:
    'Roles per location, unit conversion, scheduled Slack count links and PDF purchase orders. Next.js, NestJS, Prisma, PostgreSQL.',
  [EWA_PATH]:
    'Picks up bill PDFs from ten inboxes, extracts 17 fields with AI and writes one spreadsheet tab per building. Make.com, Python, Zoho.',
};

const skills: [string, string][] = [
  ['Languages', 'Java, Go, Python, TypeScript, JavaScript, Bash, C++, VBA'],
  ['Backend and web', 'Spring Boot, FastAPI, NestJS, Express, React, Next.js, React Native'],
  ['Data and messaging', 'PostgreSQL, PL/pgSQL, MySQL, Kafka, Redis, DynamoDB, Firestore, Neo4j'],
  ['Cloud and DevOps', 'AWS, Docker, Terraform, Packer, Ansible, GitHub Actions, GitLab CI, Jenkins'],
  ['Platform and security', 'Apigee, Datadog, OWASP ZAP, Cloud Custodian'],
];

const highlights = [
  'Bashaway 2022: winners of the inter-university scripting and automation competition',
  'IEEEXtreme 16.0: 9th in Sri Lanka and 220th worldwide, out of around 3,000 teams',
  'Idea Cloud 2025 (University of Ruhuna): first runners-up in the business concept competition',
  'Code Squad V3.0 (University of Sri Jayewardenepura): second runners-up',
  'AWS Cloud Technical Essentials certificate',
];

// The colour of each stack of skills.
const stackColors = ['c-yellow', 'c-blue', 'c-white', 'c-red', 'c-ink'];

const contactLinks = [
  { href: `mailto:${EMAIL}`, label: EMAIL, icon: LuMail },
  { href: RESUME_PATH, label: 'Résumé (PDF)', icon: LuFileText },
  { href: LINKEDIN_URL, label: 'LinkedIn', icon: LuLinkedin },
  { href: GITHUB_URL, label: 'GitHub', icon: LuGithub },
];

function ContactLinks() {
  return (
    <div className="hero-links">
      {contactLinks.map(({ href, label, icon: Icon }) => (
        <a key={label} href={href} {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
          <Icon aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <PageShell audit={false} className="home-world">
      <JsonLd data={homeSchema()} />

      <CrateStage>
        <header className="hero home-wide" data-scene="name">
          <div className="hero-text">
            <div>
              <h1>
                <span>Sahiru Wijesinghe, </span>
                <span>Software Engineer</span>
              </h1>
              <p className="hero-line">Backend, API platforms and DevOps</p>
            </div>
            <div className="hero-side">
              <p>
                I work on the API platform at Sysco Labs in Sri Lanka, and spent 11 months on its warehouse integrations before that. As an
                intern, I cut a fintech platform’s image build times by 62.5%. First Class degree in Computer Science
                and Engineering, and an IEEE paper.
              </p>
              <ContactLinks />
            </div>
          </div>
        </header>

        <section aria-labelledby="experience" className="jobs">
          <h2 id="experience" className="home-wide">
            Experience
          </h2>
          <ol>
            {experience.map((e) => (
              <li key={e.scene} className="job home-wide" data-scene={e.scene} data-note={e.note}>
                <div className="job-text">
                  <p className="job-when">{e.period}</p>
                  <h3>{e.role}</h3>
                  <p className="job-org">{e.org}</p>
                  <ul className="job-points">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <ul className="job-tech" aria-label="Technologies">
                    {e.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </CrateStage>

      <div className="relative home-wide pt-20 sm:pt-32 pb-20 space-y-24 sm:space-y-36">
        <section aria-labelledby="work">
          <h2 id="work">Selected work</h2>
          <ProjectCards heading="h3" ids={featuredProjects} />
          <p className="more-link">
            <Link href="/projects">See all projects</Link>
          </p>

          <h3 className="mt-20 text-2xl sm:text-3xl">Systems built for clients</h3>
          <ul className="rows">
            {Object.entries(builtWith).map(([path, how]) => {
              const { name, screen, crate } = getCaseStudy(path);
              return (
                <li key={path}>
                  <Link href={path}>
                    <Image src={screen} alt="" width={1600} height={900} sizes="(max-width: 900px) 40vw, 260px" className={crate} />
                    <h4>{name}</h4>
                    <p>{how}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="more-link">
            <Link href="/work">See all client case studies</Link>
          </p>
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

        <section id="contact" aria-labelledby="contact-title" className="crate crate-lead c-yellow scroll-mt-24">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>
              Email me about a backend, platform or DevOps role, or to ask how any of this was built. The résumé has the
              same facts on two pages.
            </p>
            <ContactLinks />
          </div>
          <Image src="/me3.png" alt="Sahiru Wijesinghe" width={320} height={320} className="contact-photo" />
        </section>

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
