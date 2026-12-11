import { ogCard, ogSize } from '../../lib/og';

// TODO(Sahiru): once the demo-data poster exists, replace this file with a static
// opengraph-image.jpg (1200x630) in this folder to use the poster instead.
export const alt = 'Case study: their suppliers weren’t getting the orders. The spreadsheet said they had been sent.';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return ogCard({
    eyebrow: 'Case study · Restaurant ordering',
    title: 'Their suppliers weren’t getting the orders. The spreadsheet said they had been sent.',
    footer: 'sahiru.me/work/restaurant-ordering',
  });
}
