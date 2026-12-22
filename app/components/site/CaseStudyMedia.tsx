import { CASE_STUDY_MEDIA, type CaseStudyMediaConfig } from '../../lib/site';

/** Walkthrough video for a case study. Nothing but the first few bytes loads until it is played. */
export default function CaseStudyMedia({
  media = CASE_STUDY_MEDIA,
  label = 'Two-minute walkthrough of the ordering app, using demo data',
}: {
  media?: CaseStudyMediaConfig;
  label?: string;
}) {
  return (
    <video
      className="w-full aspect-video rounded-lg"
      style={{ background: 'var(--ink)' }}
      controls
      preload="metadata"
      playsInline
      poster={`/_next/image?url=${encodeURIComponent(media.poster)}&w=1080&q=75`}
      aria-label={label}
    >
      <source src={media.src} type="video/mp4" />
    </video>
  );
}
