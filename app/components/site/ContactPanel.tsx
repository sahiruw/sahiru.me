'use client';
import { useEffect, useRef, useState } from 'react';
import { LuCalendarDays, LuExternalLink, LuPenLine } from 'react-icons/lu';
import AuditForm from './AuditForm';
import { setSessionTag, trackEvent } from '../../lib/analytics';
import { SCHEDULING_URL } from '../../lib/site';

type Tab = 'book' | 'form';

const CALENDLY_EVENTS: Record<string, string> = {
  'calendly.event_type_viewed': 'calendly_viewed',
  'calendly.date_and_time_selected': 'calendly_time_selected',
  'calendly.event_scheduled': 'calendly_scheduled',
};

/**
 * The ways to get in touch: pick a time, send the form, or chat on WhatsApp.
 * The "Pick a time" tab appears when SCHEDULING_URL is set in lib/site.ts,
 * and the calendar loads only when it is near the screen, so it doesn't slow
 * the page.
 */
export default function ContactPanel({ source = 'home' }: { source?: string }) {
  const [tab, setTab] = useState<Tab>(SCHEDULING_URL ? 'book' : 'form');
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  // Load Calendly only when the calendar is close to the screen.
  useEffect(() => {
    const el = calendarRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShowCalendar(true);
        observer.disconnect();
      },
      { rootMargin: '400px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Forward Calendly iframe booking steps to Clarity, since cross-origin iframes aren't directly observable.
  useEffect(() => {
    if (!SCHEDULING_URL || !showCalendar) return;
    function handleMessage(e: MessageEvent) {
      if (e.origin !== 'https://calendly.com') return;
      const event = typeof e.data === 'object' && e.data !== null ? e.data.event : undefined;
      const mapped = typeof event === 'string' ? CALENDLY_EVENTS[event] : undefined;
      if (!mapped) return;
      setSessionTag('audit_source', source);
      trackEvent(mapped);
    }
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [showCalendar, source]);

  const tabs = [
    { key: 'book' as const, label: 'Pick a time', Icon: LuCalendarDays },
    { key: 'form' as const, label: 'Send details', Icon: LuPenLine },
  ];

  return (
    <div>
      {SCHEDULING_URL && (
        <div
          role="group"
          aria-label="How would you like to book?"
          className="grid grid-cols-2 gap-1 p-1 mb-6 rounded-md border"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)' }}
        >
          {tabs.map(({ key, label, Icon }) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  if (tab !== key) {
                    setSessionTag('audit_source', source);
                    trackEvent(key === 'book' ? 'contact_tab_book' : 'contact_tab_form');
                  }
                  setTab(key);
                }}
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

      {/* Stays mounted, so a half-finished booking survives a tab switch */}
      {SCHEDULING_URL && (
        <div hidden={tab !== 'book'}>
          <div ref={calendarRef} className="h-[700px]">
            {showCalendar && (
              <iframe
                src={`${SCHEDULING_URL}${SCHEDULING_URL.includes('?') ? '&' : '?'}embed_domain=${window.location.host}&embed_type=Inline&hide_event_type_details=1&hide_gdpr_banner=1&primary_color=2457e6`}
                title="Pick a time for your workflow audit"
                className="w-full h-full rounded-md border"
                style={{ borderColor: 'var(--border)' }}
              />
            )}
          </div>
          <a
            href={SCHEDULING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setSessionTag('audit_source', source);
              trackEvent('calendly_open_new_tab');
            }}
            className="mt-3 inline-flex items-center gap-2 py-1 text-sm underline underline-offset-4"
            style={{ color: 'var(--text-muted)' }}
          >
            Calendar not loading? Open it in a new tab <LuExternalLink aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
