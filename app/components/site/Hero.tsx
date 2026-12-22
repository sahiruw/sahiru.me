import Image from 'next/image';
import CrateStage from '../home/CrateStage';
import { AuditButton } from './ui';
import { AUDIT_PRICE } from '../../lib/site';

const problems = [
  ['Errors nobody catches', 'A formula breaks or a row lands in the wrong place. Nobody notices until a customer or supplier does.'],
  ['A script only one person understands', 'When they are away, nobody dares touch it.'],
  ['The same change, in every copy', 'Each location or team has its own copy, and they drift apart.'],
  ['Orders and reports that fail silently', 'The sheet says it was sent. It never arrived.'],
];

const fixes = [
  ['One place for everyone', 'Every person and location works in the same system, so there are no copies to keep in step.'],
  ['Mistakes stopped at the door', 'Entries are checked as they go in, and each person can only change what they should.'],
  ['Paperwork that does itself', 'Orders, reports and invoices are filled in, filed and emailed for you.'],
  ['Yours to keep', 'You own the code and the data, whether or not you keep working with me.'],
];

function Points({ items }: { items: string[][] }) {
  return (
    <ul className="points">
      {items.map(([title, body]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ul>
  );
}

/** The offer, told by one heap of crates: the mess, the mistakes in it, and the same crates in order. */
export default function Hero() {
  return (
    <CrateStage>
      <section aria-labelledby="hero-title" className="job home-wide" data-scene="pile">
        <div className="job-text">
          <h1 id="hero-title">Your operations run on spreadsheets that keep breaking. I replace them with systems that don’t.</h1>
          <p className="job-body">
            I fix ordering, inventory, scheduling and reporting workflows that live in Google Sheets, Excel and scripts,
            or replace them with a simple web app you own.
          </p>
          <div className="mt-6">
            <AuditButton className="w-full sm:w-auto" />
            <p className="mt-3 text-[0.9375rem]" style={{ color: 'var(--text-muted)' }}>
              {AUDIT_PRICE}. You get a short written report and a fixed quote, with no obligation.
            </p>
          </div>
          <figure className="mt-6 max-w-[34rem] border-t pt-5" style={{ borderColor: 'var(--border)' }}>
            <blockquote className="font-semibold leading-snug">
              “A wizard at app script. His script saves us hours every week.”
            </blockquote>
            <figcaption className="mt-1 text-[0.9375rem]" style={{ color: 'var(--text-muted)' }}>
              Returning Fiverr client, United States, 2024
            </figcaption>
          </figure>
          <div className="mt-5 flex items-center gap-3">
            <Image src="/me3.png" alt="" width={48} height={48} className="h-12 w-12 rounded-md object-cover object-top" priority />
            <p className="text-[0.9375rem] leading-snug" style={{ color: 'var(--text-muted)' }}>
              I’m Sahiru, a software engineer.{' '}
              <a href="#reviews" className="font-semibold underline underline-offset-4" style={{ color: 'var(--text)' }}>
                4.8 out of 5 from 600+ Fiverr reviews
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="problems" aria-labelledby="problems-title" className="job home-wide" data-scene="faults">
        <div className="job-text">
          <h2 id="problems-title">Problems you’ll recognize</h2>
          <Points items={problems} />
        </div>
      </section>

      <section aria-labelledby="fix-title" className="job home-wide" data-scene="tidy">
        <div className="job-text">
          <h2 id="fix-title">The same work, in order</h2>
          <Points items={fixes} />
        </div>
      </section>
    </CrateStage>
  );
}
