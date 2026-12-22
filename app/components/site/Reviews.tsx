import { LuStar, LuArrowUpRight } from 'react-icons/lu';
import { Section, SectionHeader } from './ui';
import { FIVERR_URL } from '../../lib/site';

// Real Fiverr reviews (lightly trimmed). Source: fiverr_reviews.json in the repo root.
const reviews = [
  {
    quote:
      'His deep understanding in data processing transformed my workflow, cutting my processing time by 75%! He handled revisions swiftly and with meticulous attention to details.',
    who: 'Fiverr client, United States',
    work: 'Spreadsheet automation · 2025',
  },
  {
    quote:
      'He wrote a very complicated script that reads specific lines from my emails and then enters them into a Google Sheet. This will save hours every week of manual entry.',
    who: 'Fiverr client, United States',
    work: 'Google Sheets script · 2024',
  },
  {
    quote:
      'I use the spreadsheet regularly and the automation has saved me hours of time each month. Sahiru was happy to talk me through the set up and covered any questions off on a call.',
    who: 'Fiverr client, United Kingdom',
    work: 'Spreadsheet automation · 2024',
  },
];

const stats = [
  { value: '4.8', label: 'average rating on Fiverr' },
  { value: '600+', label: 'client reviews' },
  // 91 of the 352 clients in fiverr_reviews.json left reviews on more than one day.
  { value: '1 in 4', label: 'reviewing clients came back' },
];

export default function Reviews() {
  return (
    <Section id="reviews" labelledBy="reviews-title" muted>
      <SectionHeader
        id="reviews-title"
        title="What clients say"
      />

      <dl className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-12 text-center">
        {stats.map(({ value, label }) => (
          <div key={label}>
            <dt className="sr-only">{label}</dt>
            <dd>
              <span className="block text-3xl sm:text-4xl font-serif font-bold" style={{ color: 'var(--text)' }}>
                {value}
              </span>
              <span className="block text-xs sm:text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                {label}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.map(({ quote, who, work }) => (
          <li
            key={quote}
            className="p-6 rounded-lg border flex flex-col"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <div className="flex gap-0.5 mb-3" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <LuStar key={i} aria-hidden="true" className="h-4 w-4" style={{ color: 'var(--amber)', fill: 'var(--amber)' }} />
              ))}
            </div>
            <blockquote className="text-sm sm:text-base leading-relaxed flex-1" style={{ color: 'var(--text)' }}>
              “{quote}”
            </blockquote>
            <p className="mt-4 text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {who}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-faint)' }}>
              {work}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-center">
        <a
          href={FIVERR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 decoration-[var(--amber)]"
          style={{ color: 'var(--text)' }}
        >
          Read all reviews on Fiverr
          <LuArrowUpRight aria-hidden="true" style={{ color: 'var(--amber-text)' }} />
        </a>
      </p>
    </Section>
  );
}
