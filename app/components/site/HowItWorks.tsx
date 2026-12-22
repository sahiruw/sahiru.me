import { Section, SectionHeader, AuditButton } from './ui';
import { AUDIT_PRICE } from '../../lib/site';

const steps = [
  {
    title: 'Workflow audit',
    body: 'A 30-minute call plus a short written report: how the workflow runs now, what it costs you, whether to fix or replace it, and a fixed quote. No obligation to go ahead.',
    price: AUDIT_PRICE,
    crate: 'c-yellow',
  },
  {
    title: 'Fix or stabilize',
    crate: 'c-blue',
    body: 'When you don’t need an app, I harden the sheet or script you already have so it stops breaking.',
    price: 'Fixed quote after the audit',
  },
  {
    title: 'Build',
    crate: 'c-white',
    body: 'A web app that replaces one workflow, built next to the old one so nothing stops. The quote says how long it will take.',
    price: 'Fixed quote after the audit',
  },
  {
    title: 'Care plan',
    crate: 'c-red',
    body: 'Monthly hosting, fixes and small changes, so the system keeps up with your business.',
    price: 'Monthly, quoted after the audit',
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-it-works-title">
      <SectionHeader
        id="how-it-works-title"
        title="Start small. Decide with real numbers."
        intro="Every engagement starts with a free audit. You get a clear answer and a fixed quote before you commit to anything bigger."
      />

      <ol className="steps">
        {steps.map((step, i) => (
          <li key={step.title} className={`crate ${step.crate}`}>
            <h3>
              {i + 1}. {step.title}
            </h3>
            <p>{step.body}</p>
            <p className="font-bold">{step.price}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <AuditButton />
      </div>
    </Section>
  );
}
