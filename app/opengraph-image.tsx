import { ogCard, ogSize } from './lib/og';

export const alt = 'Your operations run on spreadsheets that keep breaking. Sahiru Wijesinghe replaces them with systems your team can rely on.';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return ogCard({
    eyebrow: 'Workflow systems',
    title: 'Your operations run on spreadsheets that keep breaking. I replace them with systems your team can rely on.',
    footer: 'Book a workflow audit · sahiru.me',
  });
}
