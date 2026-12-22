import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { LuArrowLeft, LuArrowUpRight } from 'react-icons/lu';
import PageShell from '../../components/site/PageShell';
import { projects } from '../../api/projects/projects';

type Props = { params: { id: string } };

// Only the projects in the list exist; any other id is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map((p) => ({ id: String(p.id) }));
}

// Not every project has links, pictures or lessons to show.
type Project = (typeof projects)[number] & {
    links?: { title: string; url: string }[];
    images?: { src: string; width: number; height: number; alt: string }[];
    imagesCaption?: string;
    /** The images are phone screens, shown side by side. */
    phones?: boolean;
    challenges?: string;
    lessonsLearned?: string;
};

const findProject = (id: string): Project | undefined => projects.find((p) => String(p.id) === id);

export function generateMetadata({ params }: Props): Metadata {
    const project = findProject(params.id);
    if (!project) return {};
    const url = `/projects/${project.id}`;
    return {
        title: `${project.title} | Sahiru Wijesinghe`,
        description: project.shortDescription,
        alternates: { canonical: url },
        openGraph: {
            title: project.title,
            description: project.shortDescription,
            url,
            type: 'article',
            images: ['/opengraph-image.png'],
        },
    };
}

export default function ProjectPage({ params }: Props) {
    const project = findProject(params.id);
    if (!project) notFound();

    const next = projects[(projects.findIndex((p) => p.id === project.id) + 1) % projects.length];
    const story = [
        ['The problem', project.problem],
        ['What I built', project.solution],
        ['How it works', project.architecture],
        ['Main challenge', project.challenges],
        ['Takeaway', project.lessonsLearned],
    ].filter(([, body]) => body);

    return (
        <PageShell audit={false}>
            <article className="home-wide pt-6 sm:pt-10 pb-20 sm:pb-28">
                <Link href="/projects" className="inline-flex items-center gap-2 py-1 font-semibold hover:underline underline-offset-4" style={{ color: 'var(--amber-text)' }}>
                    <LuArrowLeft aria-hidden="true" /> All projects
                </Link>

                <header className={`crate crate-lead mt-5 ${project.crate}`}>
                    <div>
                        <p className="kind">{project.category}</p>
                        <h1>{project.title}</h1>
                        <p>{project.shortDescription}</p>
                    </div>
                    <Image src={`/projects/art/${project.id}.webp`} alt={project.art} width={960} height={640} sizes="(max-width: 900px) 90vw, 440px" className="crate-art" priority />
                </header>

                <div className="mt-8 mb-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <ul className="job-tech !mt-0" aria-label="Technologies">
                        {project.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                    <div className="flex shrink-0 flex-col items-start gap-2">
                        {project.links?.map((link) => (
                            <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1.5 font-bold underline underline-offset-4"
                            >
                                {link.title} <LuArrowUpRight aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                </div>

                {project.images && (
                    <figure className="mb-12">
                        <div className={project.phones ? 'phones' : 'grid gap-4'}>
                            {project.images.map((img) => (
                                <Image
                                    key={img.src}
                                    {...img}
                                    alt={img.alt}
                                    sizes={project.phones ? '240px' : '(max-width: 1152px) 100vw, 1088px'}
                                    className="w-full h-auto rounded-lg"
                                />
                            ))}
                        </div>
                        {project.imagesCaption && (
                            <figcaption className="mt-3 text-sm" style={{ color: 'var(--text-faint)' }}>
                                {project.imagesCaption}
                            </figcaption>
                        )}
                    </figure>
                )}

                <div className="story">
                    {story.map(([title, body]) => (
                        <section key={title}>
                            <h2>{title}</h2>
                            <p>{body}</p>
                        </section>
                    ))}
                    <section>
                        <h2>Outcome</h2>
                        <ul className="list-disc pl-5 space-y-1.5 marker:text-[var(--amber)]">
                            {project.results.map((r) => (
                                <li key={r}>{r}</li>
                            ))}
                        </ul>
                    </section>
                </div>

                <nav aria-label="More projects" className="mt-12">
                    <p className="mb-3 font-semibold" style={{ color: 'var(--text-muted)' }}>Next project</p>
                    <Link href={`/projects/${next.id}`} className={`crate crate-next ${next.crate}`}>
                        <span className="text-2xl font-extrabold">{next.title}</span>
                    </Link>
                </nav>
            </article>
        </PageShell>
    );
}
