import { LuReceipt, LuRefreshCw, LuFileText, LuKeyRound } from 'react-icons/lu';
import { Section, SectionHeader } from './ui';

const principles = [
  {
    icon: LuReceipt,
    title: 'Fixed scope, fixed price',
    body: 'You know what you’re getting and what it costs before work starts.',
  },
  {
    icon: LuRefreshCw,
    title: 'Your live system keeps running',
    body: 'I build the new system alongside the old one. Nothing stops while we switch over.',
  },
  {
    icon: LuFileText,
    title: 'A written update every week',
    body: 'What got done, what’s next and anything I need from you. No chasing.',
  },
  {
    icon: LuKeyRound,
    title: 'You own the code and data',
    body: 'Everything I build is yours. You’re never stuck with me.',
  },
];

export default function HowIWork() {
  return (
    <Section id="how-i-work" labelledBy="how-i-work-title">
      <SectionHeader id="how-i-work-title" eyebrow="How I work" title="No surprises, no lock-in" />
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {principles.map(({ icon: Icon, title, body }) => (
          <li key={title}>
            <Icon aria-hidden="true" className="text-2xl mb-3" style={{ color: 'var(--amber-text)' }} />
            <h3 className="text-base font-bold mb-1.5" style={{ color: 'var(--text)' }}>
              {title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {body}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
