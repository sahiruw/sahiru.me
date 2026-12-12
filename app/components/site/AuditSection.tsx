import { FaWhatsapp } from 'react-icons/fa';
import { LuCheck } from 'react-icons/lu';
import { Section, Eyebrow } from './ui';
import ContactPanel from './ContactPanel';
import { AUDIT_PRICE, SCHEDULING_URL, FIVERR_URL, WHATSAPP_URL } from '../../lib/site';

const includes = [
  'A 60-minute call about one workflow',
  'A short written report: how it runs now and what it costs you',
  'A clear recommendation: fix it, or replace it',
  'A fixed quote for the work',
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
            Book a workflow audit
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

          <ul className="mt-6 space-y-3">
            {includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
                <LuCheck aria-hidden="true" className="mt-1 shrink-0" style={{ color: 'var(--amber-text)' }} />
                {item}
              </li>
            ))}
          </ul>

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
              className="flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-3.5 font-semibold text-base hover:underline underline-offset-4"
              style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--bg-card)' }}
            >
              <FaWhatsapp aria-hidden="true" className="text-xl" style={{ color: '#25D366' }} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div
          className="lg:col-span-7 p-5 sm:p-8 rounded-3xl border"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <ContactPanel source={source} />
        </div>
      </div>
    </Section>
  );
}
