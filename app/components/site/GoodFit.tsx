import { Section, SectionHeader } from './ui';

const replace = [
  'Several people or locations edit it, and their copies drift apart.',
  'One wrong edit can break an order, an invoice or a report.',
  'Someone retypes the same data from emails, PDFs or paper.',
  'Only one person knows how it works.',
];

const keep = [
  'One person uses it, and it does the job.',
  'You’re still changing how the work is done every week.',
  'An off-the-shelf tool already does what you need. If I know of one, I’ll say so.',
];

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xl sm:text-2xl">{title}</h3>
      <ul className="mt-5 border-b" style={{ borderColor: 'var(--border)' }}>
        {items.map((item) => (
          <li key={item} className="border-t py-4 leading-relaxed" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Tells visitors when not to hire me, so the rest of the page is easier to believe. */
export default function GoodFit() {
  return (
    <Section id="good-fit" labelledBy="good-fit-title">
      <SectionHeader
        id="good-fit-title"
        title="Not every spreadsheet needs replacing"
        intro="If yours only needs a repair, the audit will say so."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        <List title="Time to replace it" items={replace} />
        <List title="Keep the spreadsheet" items={keep} />
      </div>
    </Section>
  );
}
