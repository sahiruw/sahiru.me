import { LuChevronDown } from 'react-icons/lu';
import { Section, SectionHeader } from './site/ui';

const faqs = [
  {
    q: 'What does the audit include?',
    a: 'A 30-minute call where you walk me through the workflow, then a short written report: how it runs today, what it costs you, whether to fix or replace it, and a fixed quote for the work. The audit is free, and there’s no obligation to go ahead with the work.',
  },
  {
    q: 'What will the work cost?',
    a: 'It depends on the workflow, so you get a fixed quote after the audit. What moves it most is how many people and locations use the system, how many rules and exceptions it has to follow, and how many other tools it connects to. You see the price before any work starts.',
  },
  {
    q: 'How long does it take?',
    a: 'The quote gives you a date range for your project. For a sense of scale: one client’s second set of safety forms took under a month. A bill-reading automation went from its first property to every property in about two months. Rebuilding a 27-tab spreadsheet as a web app took about seven months.',
  },
  {
    q: 'What happens to my current spreadsheet?',
    a: 'It keeps running. I build the new system next to it, so you can compare the two before you switch. Which of your existing records move across is agreed in the quote.',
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
    <Section id="faq" labelledBy="faq-title" muted>
      <div className="max-w-3xl mx-auto">
        <SectionHeader id="faq-title" title="Questions you might have" />
        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="group rounded-lg border overflow-hidden"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
            >
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden p-5 sm:p-6 flex items-center justify-between gap-4 rounded-lg">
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
