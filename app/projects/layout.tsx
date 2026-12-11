import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engineering work | Sahiru Wijesinghe',
  description:
    'Backend, cloud and AI engineering projects by Sahiru Wijesinghe: deployment tooling, supply chain integrations, cloud governance and workflow automation.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Engineering work by Sahiru Wijesinghe',
    description: 'Backend, cloud and AI engineering projects.',
    url: '/projects',
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
