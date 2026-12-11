import React from 'react';
import { LuArrowRight } from 'react-icons/lu';

export const primaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-base shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5';

export const primaryButtonStyle: React.CSSProperties = {
  background: 'var(--amber)',
  color: 'var(--on-amber)',
};

export function AuditButton({ className = '', label = 'Book a workflow audit' }: { className?: string; label?: string }) {
  return (
    <a href="#audit" className={`${primaryButtonClass} ${className}`} style={primaryButtonStyle}>
      {label}
      <LuArrowRight aria-hidden="true" />
    </a>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block text-xs font-mono font-semibold tracking-wider uppercase px-3 py-1 rounded-full border"
      style={{ color: 'var(--amber-text)', borderColor: 'var(--amber)', background: 'var(--amber-light)' }}
    >
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  align = 'center',
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={`max-w-2xl mb-10 sm:mb-12 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className="text-3xl sm:text-4xl font-bold font-serif mt-4 tracking-tight text-balance"
        style={{ color: 'var(--text)' }}
      >
        {title}
      </h2>
      {intro && (
        <p className="text-base sm:text-lg mt-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function Section({
  id,
  labelledBy,
  muted = false,
  children,
  className = '',
}: {
  id: string;
  labelledBy: string;
  muted?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative z-10 py-16 sm:py-24 border-t ${className}`}
      style={{ borderColor: 'var(--border)', background: muted ? 'var(--bg-muted)' : 'var(--bg)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
