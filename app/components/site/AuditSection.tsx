import { FaWhatsapp } from 'react-icons/fa';
import { Section, Eyebrow } from './ui';
import ContactPanel from './ContactPanel';
import { AUDIT_PRICE, SCHEDULING_URL, FIVERR_URL, WHATSAPP_URL } from '../../lib/site';

const steps = [
  'We talk for 30 minutes. You show me one workflow as it runs today. Have the spreadsheet open; there’s nothing else to prepare.',
  'You get a short written report: how it runs now, what it costs you, and whether to fix it, replace it or leave it alone.',
  'The report includes a fixed quote. Go ahead, or keep the report and do nothing.',
];

export default function AuditSection({ source = 'home', muted = true }: { source?: string; muted?: boolean }) {
  return (
    <Section id="audit" labelledBy="audit-title" muted={muted}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <Eyebrow>Next step</Eyebrow>
          <h2
            id="audit-title"
            className="text-3xl sm:text-4xl font-bold font-serif mt-4 tracking-tight"
            style={{ color: 'var(--text)' }}
          >
            Book your free audit
          </h2>
          <p className="text-base sm:text-lg mt-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {SCHEDULING_URL
              ? 'Pick a time that suits you, or tell me which workflow is giving you trouble and I’ll reply within one business day.'
              : 'Tell me which workflow is giving you trouble. I’ll reply within one business day with a time for the call.'}
          </p>

          <p className="mt-6 text-2xl font-serif font-bold" style={{ color: 'var(--text)' }}>
            {AUDIT_PRICE}
            <span className="block text-sm font-sans font-normal mt-1" style={{ color: 'var(--text-muted)' }}>
              No obligation to build anything
            </span>
          </p>

          <h3 className="mt-6 text-lg">What happens next</h3>
          <ol
            className="mt-3 space-y-3 list-decimal pl-5 text-sm sm:text-base leading-relaxed marker:font-bold marker:text-[var(--amber-text)]"
            style={{ color: 'var(--text-muted)' }}
          >
            {steps.map((step) => (
              <li key={step} className="pl-1">
                {step}
              </li>
            ))}
          </ol>

          <figure className="mt-8">
            <blockquote className="font-semibold leading-snug">
              “The automation that has been created has just reduced 80% of that tasks workload.”
            </blockquote>
            <figcaption className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
              Fiverr client, United Kingdom, 2021
            </figcaption>
          </figure>

          <p className="mt-8 text-sm" style={{ color: 'var(--text-muted)' }}>
            Just need one formula, macro or script fixed?{' '}
            <a
              href={FIVERR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
              style={{ color: 'var(--text)' }}
            >
              Hire me on Fiverr
            </a>{' '}
            for small one-off jobs.
          </p>

          <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
            <p className="mb-3 text-sm" style={{ color: 'var(--text-muted)' }}>
              Have a quick question first?
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-md border px-6 py-3.5 font-semibold text-base hover:underline underline-offset-4"
              style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--bg-card)' }}
            >
              <FaWhatsapp aria-hidden="true" className="text-xl" style={{ color: '#25D366' }} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div
          className="lg:col-span-7 p-5 sm:p-8 rounded-lg border"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <ContactPanel source={source} />
        </div>
      </div>
    </Section>
  );
}
