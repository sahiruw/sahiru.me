import { Section } from './ui';

const problems = [
  {
    title: 'Errors nobody catches',
    body: 'A formula breaks or a row lands in the wrong place. Nobody notices until a customer or supplier does.',
  },
  {
    title: 'A script only one person understands',
    body: 'The sheet runs on Apps Script or macros one person wrote. When they are away, nobody dares touch it.',
  },
  {
    title: 'The same change, in every copy',
    body: 'Each location or team has its own copy. Adding a product or vendor means editing all of them, and they drift apart.',
  },
  {
    title: 'Orders and reports that fail silently',
    body: 'The sheet says it was sent. It never arrived. You find out when it is already late.',
  },
];

export default function Problems() {
  return (
    <Section id="problems" labelledBy="problems-title" muted>
      <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16">
        <div>
          <h2
            id="problems-title"
            className="text-3xl sm:text-4xl font-bold font-serif tracking-tight text-balance"
            style={{ color: 'var(--text)' }}
          >
            Problems you&apos;ll recognize
          </h2>
          <p className="text-base sm:text-lg mt-4 leading-relaxed max-w-md" style={{ color: 'var(--text-muted)' }}>
            Spreadsheets are a great way to start. They get fragile once several people, locations or scripts depend
            on them.
          </p>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {problems.map(({ title, body }, i) => (
            <li key={title} className="pl-5 border-l-2" style={{ borderColor: 'var(--amber)' }}>
              <span className="font-mono text-xs" style={{ color: 'var(--amber-text)' }} aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="text-lg font-bold font-serif mt-1 mb-1.5" style={{ color: 'var(--text)' }}>
                {title}
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
