import Image from 'next/image';
import { LuPlay } from 'react-icons/lu';
import { CountScreenMock } from './Mocks';
import { CASE_STUDY_MEDIA, type CaseStudyMediaConfig } from '../../lib/site';

/**
 * Walkthrough video for the restaurant case study.
 * - mode="video": a real <video> that loads nothing until played (preload="none", no autoplay).
 * - mode="poster": just the poster image, for the home page teaser.
 * Until CASE_STUDY_MEDIA is filled in, both show an illustration with demo data.
 */
export default function CaseStudyMedia({
  mode = 'video',
  media = CASE_STUDY_MEDIA,
  label = 'Two-minute walkthrough of the ordering app, using demo data',
}: {
  mode?: 'video' | 'poster';
  media?: CaseStudyMediaConfig;
  label?: string;
}) {
  const { src, poster, startAt, previewAt } = media;

  if (mode === 'video' && src) {
    return (
      <video
        className="w-full aspect-video rounded-2xl border"
        style={{ borderColor: 'var(--border)', background: '#000' }}
        controls
        preload="metadata"
        playsInline
        poster={poster ? `/_next/image?url=${encodeURIComponent(poster)}&w=1080&q=75` : undefined}
        aria-label={label}
      >
        <source src={poster || !startAt ? src : `${src}#t=${startAt}`} type="video/mp4" />
      </video>
    );
  }

  // Home page tile with no poster image: a still frame from the video itself.
  if (mode === 'poster' && src && !poster) {
    return (
      <div
        className="relative w-full aspect-video rounded-2xl border overflow-hidden group"
        style={{ borderColor: 'var(--border)', background: '#10262A' }}
      >
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={`${src}#t=${previewAt}`}
          preload="metadata"
          muted
          playsInline
          tabIndex={-1}
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3"
        >
          <span
            className="h-12 w-12 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110"
            style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
          >
            <LuPlay className="h-5 w-5 ml-0.5" />
          </span>
        </span>
        <span
          className="absolute bottom-3 left-3 font-mono text-[11px] px-2 py-1 rounded-md border"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          2-min walkthrough · demo data
        </span>
      </div>
    );
  }

  if (poster) {
    return (
      <div
        className="relative w-full aspect-video rounded-2xl border overflow-hidden"
        style={{ borderColor: 'var(--border)' }}
      >
        <Image
          src={poster}
          alt="The ordering app, shown with demo data"
          fill
          sizes="(max-width: 768px) 100vw, 900px"
          className="object-cover"
        />
      </div>
    );
  }

  // Until the demo-data video and poster are supplied: an illustration of the
  // counting screen, built from HTML with demo data.
  return (
    <div
      className="relative w-full rounded-2xl border overflow-hidden flex items-center justify-center pt-8 pb-14 sm:pt-10 sm:pb-14"
      style={{
        borderColor: 'var(--border)',
        background: 'radial-gradient(circle at 70% 30%, var(--amber-light), transparent 60%), var(--bg-muted)',
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative" role="img" aria-label="Illustration of the app's stock count screen on a phone, with demo data">
        <CountScreenMock />
      </div>
      <span
        className="absolute bottom-3 left-3 font-mono text-[11px] px-2 py-1 rounded-md border"
        style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
      >
        {mode === 'video' ? 'Demo data · walkthrough video coming soon' : 'Demo data'}
      </span>
    </div>
  );
}
