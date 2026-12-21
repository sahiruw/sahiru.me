import Link from 'next/link';
import PageShell from '../components/site/PageShell';
import { projects } from '../api/projects/projects';

export default function Projects() {
  return (
    <PageShell audit={false}>
      <div className="home-wide pt-10 sm:pt-16 pb-20 sm:pb-28">
        <h1 className="text-4xl sm:text-6xl">Projects</h1>
        <p className="mt-5 text-lg sm:text-xl leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>
          Backend, cloud, AI and mobile projects from my engineering work and research. Freelance client projects are in
          the{' '}
          <Link href="/work" className="underline underline-offset-4" style={{ color: 'var(--text)' }}>
            case studies
          </Link>
          .
        </p>
        <ul className="crates">
          {projects.map((p) => (
            <li key={p.id}>
              <Link href={`/projects/${p.id}`} className={`crate ${p.crate}`}>
                <p className="kind">{p.category}</p>
                <h2>{p.title}</h2>
                <p>{p.shortDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
