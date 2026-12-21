'use client';
import React, { useState } from 'react';
import { LuCheckCircle2, LuLoader2 } from 'react-icons/lu';
import { setSessionTag, trackEvent } from '../../lib/analytics';
import { FORM_ENDPOINT, WHATSAPP_URL } from '../../lib/site';
import { primaryButtonClass, primaryButtonStyle } from './ui';

const SIZE_OPTIONS = ['1–5', '6–20', '21–100', '100+'];

type Status = 'idle' | 'sending' | 'sent' | 'error';

const fieldClass =
  'w-full rounded-md border px-4 py-3 text-base bg-[var(--bg)] border-[var(--border)] text-[var(--text)] placeholder:text-[var(--text-faint)] focus:border-[var(--amber)]';
const labelClass = 'block text-sm font-medium mb-1.5';

export default function AuditForm({ source = 'home' }: { source?: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [slow, setSlow] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real people never fill this hidden field.
    if (data.get('_honey')) return;

    setStatus('sending');
    setSlow(false);
    // FormSubmit can take 30-60 seconds to answer. Reassure the visitor, and give up after 90s.
    const slowTimer = setTimeout(() => setSlow(true), 5000);
    const controller = new AbortController();
    const abortTimer = setTimeout(() => controller.abort(), 90000);
    try {
      const business = String(data.get('business') || '');
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Workflow audit request: ${business || data.get('name')}`,
          _template: 'table',
          _replyto: data.get('email'),
          Name: data.get('name'),
          'Work email': data.get('email'),
          'Business and website': business,
          'Workflow on a spreadsheet': data.get('workflow'),
          'People or locations using it': data.get('size'),
          'What goes wrong': data.get('problems') || '(not answered)',
          'Sent from': source,
        }),
      });
      const json = await res.json().catch(() => ({}));
      const ok = res.ok && (json.success === true || json.success === 'true');
      if (!ok) throw new Error(json.message || `HTTP ${res.status}`);
      setSessionTag('audit_source', source);
      trackEvent('audit_form_submitted');
      setStatus('sent');
      form.reset();
    } catch (err) {
      console.error('Audit form failed to send:', err);
      setSessionTag('audit_source', source);
      trackEvent('audit_form_error');
      setStatus('error');
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(abortTimer);
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="text-center py-12 px-4">
        <LuCheckCircle2 aria-hidden="true" className="text-5xl mx-auto mb-4" style={{ color: 'var(--amber-text)' }} />
        <p className="text-lg sm:text-xl font-serif font-bold" style={{ color: 'var(--text)' }}>
          Thanks. I&apos;ll reply within one business day with a time for the audit call.
        </p>
      </div>
    );
  }

  const disabled = status === 'sending';

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${source}-name`} className={labelClass} style={{ color: 'var(--text)' }}>
            Name
          </label>
          <input id={`${source}-name`} name="name" type="text" required autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor={`${source}-email`} className={labelClass} style={{ color: 'var(--text)' }}>
            Work email
          </label>
          <input
            id={`${source}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${source}-business`} className={labelClass} style={{ color: 'var(--text)' }}>
          Business name and website
        </label>
        <input
          id={`${source}-business`}
          name="business"
          type="text"
          required
          autoComplete="organization"
          placeholder="e.g. Harbor Bakery, harborbakery.com"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor={`${source}-workflow`} className={labelClass} style={{ color: 'var(--text)' }}>
          Which workflow runs on a spreadsheet today?
        </label>
        <textarea
          id={`${source}-workflow`}
          name="workflow"
          required
          rows={3}
          placeholder="e.g. weekly supplier orders for each location"
          className={`${fieldClass} resize-y`}
        />
      </div>

      <div>
        <label htmlFor={`${source}-size`} className={labelClass} style={{ color: 'var(--text)' }}>
          How many people or locations use it?
        </label>
        <select id={`${source}-size`} name="size" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Choose one
          </option>
          {SIZE_OPTIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${source}-problems`} className={labelClass} style={{ color: 'var(--text)' }}>
          What goes wrong with it? <span style={{ color: 'var(--text-faint)' }}>(optional)</span>
        </label>
        <textarea id={`${source}-problems`} name="problems" rows={3} className={`${fieldClass} resize-y`} />
      </div>

      {/* Honeypot, hidden from people and screen readers */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${source}-honey`}>Leave this empty</label>
        <input id={`${source}-honey`} name="_honey" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm rounded-md border p-4" style={{ borderColor: 'var(--danger)', color: 'var(--text)' }}>
          Sorry, your request didn&apos;t go through. Please try again in a minute, or message me on{' '}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            WhatsApp
          </a>
          .
        </p>
      )}

      {disabled && slow && (
        <p role="status" className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
          Still sending. This can take up to a minute, so please keep this page open.
        </p>
      )}

      <button
        type="submit"
        disabled={disabled}
        className={`${primaryButtonClass} w-full disabled:opacity-70 disabled:cursor-wait disabled:hover:translate-y-0`}
        style={primaryButtonStyle}
      >
        {disabled ? (
          <>
            <LuLoader2 aria-hidden="true" className="animate-spin" /> Sending…
          </>
        ) : (
          'Request my workflow audit'
        )}
      </button>
    </form>
  );
}
