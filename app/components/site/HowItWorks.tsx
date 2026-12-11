import { Section, SectionHeader, AuditButton } from './ui';
import { AUDIT_PRICE } from '../../lib/site';

const steps = [
  {
    title: 'Workflow audit',
    body: 'A 60-minute call plus a short written report: how the workflow runs now, what it costs you, whether to fix or replace it, and a fixed quote. Credited against any build.',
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
        intro="Every engagement starts with a paid audit. You get a clear answer and a fixed quote before you commit to anything bigger."
      />
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0">
        {steps.map((step, i) => (
          <li key={step.title} className="relative lg:px-2">
            <div
              className="h-full p-6 rounded-2xl border flex flex-col"
              style={{
                background: 'var(--bg-card)',
                borderColor: step.start ? 'var(--amber)' : 'var(--border)',
                borderWidth: step.start ? 2 : 1,
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-mono font-semibold"
                  style={
                    step.start
                      ? { background: 'var(--amber)', color: 'var(--on-amber)' }
                      : { background: 'var(--bg-muted)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
                  }
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                {step.start && (
                  <span className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--amber-text)' }}>
                    Start here
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold font-serif mb-2" style={{ color: 'var(--text)' }}>
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--text-muted)' }}>
                {step.body}
              </p>
              <p
                className="text-sm font-semibold pt-4 border-t"
                style={{ color: step.start ? 'var(--amber-text)' : 'var(--text)', borderColor: 'var(--border)' }}
              >
                {step.price}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-10 text-center">
        <AuditButton />
      </div>
    </Section>
  );
}
