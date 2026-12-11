import { LuChevronDown } from 'react-icons/lu';
import { Section, SectionHeader } from './site/ui';
import { AUDIT_PRICE } from '../lib/site';

const faqs = [
  {
    q: 'What does the audit include?',
    a: `A 60-minute call where you walk me through the workflow, then a short written report: how it runs today, what it costs you, whether to fix or replace it, and a fixed quote for the work. The audit costs ${AUDIT_PRICE}, and that amount is credited against any build.`,
  },
  {
    q: 'What if I don’t need an app?',
    a: 'Then I’ll tell you. Often the right answer is to clean up and harden the sheet or script you already have. That’s the “Fix or stabilize” step, with a fixed quote after the audit.',
  },
  {
    q: 'Do I own the code?',
    a: 'Yes. The code and the data are yours. You get full access to both, so you’re never locked in to working with me.',
  },
  {
    q: 'What happens after launch?',
    a: 'You can run it yourself, or take a care plan: monthly hosting, fixes and small changes, quoted after the audit. Either way, you own everything.',
  },
  {
    q: 'Which time zones do you work with?',
    a: 'Calls run in the evening, Sri Lanka time. That’s morning in the US, afternoon in the UK and late afternoon in the Gulf. You also get a written update every week, so you always know where things stand.',
  },
];

export default function FAQ() {
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="max-w-3xl mx-auto">
        <SectionHeader id="faq-title" eyebrow="FAQ" title="Questions you might have" />
        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="group rounded-2xl border overflow-hidden"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
            >
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden p-5 sm:p-6 flex items-center justify-between gap-4 rounded-2xl">
                <h3 className="text-base sm:text-lg font-bold font-serif" style={{ color: 'var(--text)' }}>
                  {item.q}
                </h3>
                <LuChevronDown
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 group-open:rotate-180"
                  style={{ color: 'var(--amber-text)' }}
                />
              </summary>
              <p
                className="px-5 sm:px-6 pb-6 text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
