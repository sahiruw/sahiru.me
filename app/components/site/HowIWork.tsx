import { LuReceipt, LuRefreshCw, LuFileText, LuKeyRound } from 'react-icons/lu';
import { Section } from './ui';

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
      <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16 items-start">
        <div>
          <h2
            id="how-i-work-title"
            className="text-3xl sm:text-4xl font-bold font-serif tracking-tight text-balance"
            style={{ color: 'var(--text)' }}
          >
            No surprises, <span className="italic" style={{ color: 'var(--amber-text)' }}>no lock-in.</span>
          </h2>
          <p className="text-base sm:text-lg mt-4 leading-relaxed max-w-md" style={{ color: 'var(--text-muted)' }}>
            Replacing a system your business runs on is a risk. This is how I keep that risk small.
          </p>
        </div>
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl border overflow-hidden"
          style={{ borderColor: 'var(--border)', background: 'var(--border)', gap: '1px' }}
        >
          {principles.map(({ icon: Icon, title, body }) => (
            <li key={title} className="p-6" style={{ background: 'var(--bg-card)' }}>
              <Icon aria-hidden="true" className="text-xl mb-3" style={{ color: 'var(--amber-text)' }} />
              <h3 className="text-base font-bold mb-1.5" style={{ color: 'var(--text)' }}>
                {title}
              </h3>
              <p className="text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
