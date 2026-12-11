import { LuAlertTriangle, LuUserX, LuCopy, LuMailX } from 'react-icons/lu';
import { Section, SectionHeader } from './ui';

const problems = [
  {
    icon: LuAlertTriangle,
    title: 'Errors nobody catches',
    body: 'A formula breaks or a row lands in the wrong place. Nobody notices until a customer or supplier does.',
  },
  {
    icon: LuUserX,
    title: 'A script only one person understands',
    body: 'The sheet runs on Apps Script or macros one person wrote. When they are away, nobody dares touch it.',
  },
  {
    icon: LuCopy,
    title: 'The same change, in every copy',
    body: 'Each location or team has its own copy. Adding a product or vendor means editing all of them, and they drift apart.',
  },
  {
    icon: LuMailX,
    title: 'Orders and reports that fail silently',
    body: 'The sheet says it was sent. It never arrived. You find out when it is already late.',
  },
];

export default function Problems() {
  return (
    <Section id="problems" labelledBy="problems-title" muted>
      <SectionHeader id="problems-title" eyebrow="Sound familiar?" title="Problems you'll recognize" />
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
        {problems.map(({ icon: Icon, title, body }) => (
          <li
            key={title}
            className="p-6 rounded-2xl border flex gap-4"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <span
              className="h-10 w-10 shrink-0 rounded-xl border flex items-center justify-center"
              style={{ background: 'var(--amber-light)', borderColor: 'var(--amber)', color: 'var(--amber-text)' }}
            >
              <Icon aria-hidden="true" className="text-lg" />
            </span>
            <div>
              <h3 className="text-lg font-bold font-serif mb-1.5" style={{ color: 'var(--text)' }}>
                {title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
