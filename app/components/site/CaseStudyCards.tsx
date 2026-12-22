import Image from 'next/image';
import Link from 'next/link';
import { CASE_STUDIES } from '../../lib/caseStudies';

/** Every case study, or the first few, as a screenshot in a crate, with what it did underneath. */
export default function CaseStudyCards({ heading: Heading = 'h2', limit }: { heading?: 'h2' | 'h3'; limit?: number }) {
  return (
    <ul className="cases">
      {CASE_STUDIES.slice(0, limit).map((s) => {
        const [label, value] = s.facts.find(([l]) => l === 'Result') ?? s.facts.find(([l]) => l === 'Status')!;
        return (
          <li key={s.path}>
            <Link href={s.path}>
              <span className={`crate crate-photo ${s.crate}`}>
                <Image src={s.screen} alt={s.screenAlt} width={1600} height={900} sizes="(max-width: 768px) 100vw, 640px" />
              </span>
              <Heading>{s.name}</Heading>
              <p>{s.description}</p>
              <p>
                <strong>{label}:</strong> {value}.
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
