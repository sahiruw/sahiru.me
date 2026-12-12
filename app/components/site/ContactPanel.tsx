'use client';
import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { LuCalendarDays, LuExternalLink, LuPenLine } from 'react-icons/lu';
import AuditForm from './AuditForm';
import { SCHEDULING_URL, WHATSAPP_URL } from '../../lib/site';

type Tab = 'book' | 'form';

// Cal.com needs ?embed=true to render without its own page chrome; Calendly ignores it.
function embedUrl(url: string) {
  return `${url}${url.includes('?') ? '&' : '?'}embed=true`;
}

/**
 * The ways to get in touch: pick a time, send the form, or chat on WhatsApp.
 * "Pick a time" only appears once SCHEDULING_URL is set in lib/site.ts, and the
 * calendar loads only when the visitor opens it, so it doesn't slow the page.
 */
export default function ContactPanel({ source = 'home' }: { source?: string }) {
  const [tab, setTab] = useState<Tab>('form');

  const tabs = [
    { key: 'form' as const, label: 'Send details', Icon: LuPenLine },
    { key: 'book' as const, label: 'Pick a time', Icon: LuCalendarDays },
  ];

  return (
    <div>
      {SCHEDULING_URL && (
        <div
          role="group"
          aria-label="How would you like to book?"
          className="grid grid-cols-2 gap-1 p-1 mb-6 rounded-xl border"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)' }}
        >
          {tabs.map(({ key, label, Icon }) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setTab(key)}
                className="inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold"
                style={
                  active
                    ? { background: 'var(--amber)', color: 'var(--on-amber)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                <Icon aria-hidden="true" /> {label}
              </button>
            );
          })}
        </div>
      )}

      {/* Stays mounted so switching tabs never loses what was typed */}
      <div hidden={tab !== 'form'}>
        <AuditForm source={source} />
      </div>

      {SCHEDULING_URL && tab === 'book' && (
        <div>
          <iframe
            src={embedUrl(SCHEDULING_URL)}
            title="Pick a time for your workflow audit"
            className="w-full h-[640px] rounded-xl border"
            style={{ borderColor: 'var(--border)' }}
          />
          <a
            href={SCHEDULING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 py-1 text-sm underline underline-offset-4"
            style={{ color: 'var(--text-muted)' }}
          >
            Calendar not loading? Open it in a new tab <LuExternalLink aria-hidden="true" />
          </a>
        </div>
      )}

      <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="mb-3 text-sm text-center" style={{ color: 'var(--text-muted)' }}>
          Have a quick question first?
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-3.5 font-semibold text-base hover:underline underline-offset-4"
          style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--bg)' }}
        >
          <FaWhatsapp aria-hidden="true" className="text-xl" style={{ color: '#25D366' }} />
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
