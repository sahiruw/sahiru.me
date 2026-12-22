import Image from 'next/image';
import Link from 'next/link';
import { projects } from '../../api/projects/projects';

/** Every project as a crate. The pictures are drawn by scripts/project-art.html. */
export default function ProjectCards({ heading: Heading = 'h2' }: { heading?: 'h2' | 'h3' }) {
  return (
    <ul className="crates">
      {projects.map((p, i) => (
        <li key={p.id}>
          <Link href={`/projects/${p.id}`} className={`crate ${p.crate}`}>
            <Image
              src={`/projects/art/${p.id}.webp`}
              alt=""
              width={960}
              height={640}
              sizes={i ? '(max-width: 640px) 90vw, 420px' : '(max-width: 640px) 90vw, 560px'}
              className="crate-art"
            />
            <div>
              <p className="kind">{p.category}</p>
              <Heading>{p.title}</Heading>
              <p>{p.shortDescription}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
