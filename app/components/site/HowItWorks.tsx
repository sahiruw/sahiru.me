import Link from 'next/link';
import { Section, SectionHeader, AuditButton } from './ui';
import { AUDIT_PRICE, SPREADSHEET_SERVICE_PATH } from '../../lib/site';

const steps = [
  {
    title: 'Workflow audit',
    body: 'A 60-minute call plus a short written report: how the workflow runs now, what it costs you, whether to fix or replace it, and a fixed quote. No obligation to go ahead.',
    price: AUDIT_PRICE,
    start: true,
  },
  {
    title: 'Fix or stabilize',
    body: 'When you don’t need an app, I harden the sheet or script you already have so it stops breaking.',
    price: 'Fixed quote after the audit',
  },
  {
    title: 'Build',
    body: 'A web app that replaces one workflow, delivered in about 30 days.',
    price: 'Fixed quote after the audit',
    link: { href: SPREADSHEET_SERVICE_PATH, label: 'Turning a spreadsheet into a web app' },
  },
  {
    title: 'Care plan',
    body: 'Monthly hosting, fixes and small changes, so the system keeps up with your business.',
    price: 'Monthly, quoted after the audit',
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-it-works-title" muted>
      <SectionHeader
        id="how-it-works-title"
        eyebrow="How it works"
        title="Start small. Decide with real numbers."
        intro="Every engagement starts with a free audit. You get a clear answer and a fixed quote before you commit to anything bigger."
      />

      {/* A connected sequence: vertical rail on mobile, horizontal on large screens */}
      <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
        <span
          aria-hidden="true"
          className="absolute left-[15px] top-4 bottom-4 w-px lg:left-4 lg:right-4 lg:top-[15px] lg:bottom-auto lg:w-auto lg:h-px"
          style={{ background: 'var(--border)' }}
        />
        {steps.map((step, i) => (
          <li key={step.title} className="relative pl-12 lg:pl-0 lg:pt-12">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 h-8 w-8 rounded-full flex items-center justify-center text-sm font-mono font-semibold ring-4 ring-[var(--bg-muted)]"
              style={
                step.start
                  ? { background: 'var(--amber)', color: 'var(--on-amber)' }
                  : { background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
              }
            >
              {i + 1}
            </span>
            <h3 className="text-xl font-bold font-serif mb-2 flex items-center gap-2 flex-wrap" style={{ color: 'var(--text)' }}>
              {step.title}
              {step.start && (
                <span className="text-[11px] font-mono uppercase tracking-wider font-normal" style={{ color: 'var(--amber-text)' }}>
                  Start here
                </span>
              )}
            </h3>
            <p className="text-[15px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
              {step.body}
            </p>
            <p className="text-sm font-semibold" style={{ color: step.start ? 'var(--amber-text)' : 'var(--text)' }}>
              {step.price}
            </p>
            {step.link && (
              <Link
                href={step.link.href}
                className="mt-3 inline-block text-sm underline underline-offset-4 decoration-[var(--amber)]"
                style={{ color: 'var(--text)' }}
              >
                {step.link.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-12 text-center">
        <AuditButton />
      </div>
    </Section>
  );
}
