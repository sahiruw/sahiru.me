import Image from 'next/image';
import { CountScreenMock } from './Mocks';
import { CASE_STUDY_MEDIA } from '../../lib/site';

/**
 * Walkthrough video for the restaurant case study.
 * - mode="video": a real <video> that loads nothing until played (preload="none", no autoplay).
 * - mode="poster": just the poster image, for the home page teaser.
 * Until CASE_STUDY_MEDIA is filled in, both show an illustration with demo data.
 */
export default function CaseStudyMedia({ mode = 'video' }: { mode?: 'video' | 'poster' }) {
  const { src, poster } = CASE_STUDY_MEDIA;

  if (mode === 'video' && src) {
    return (
      <video
        className="w-full aspect-video rounded-2xl border"
        style={{ borderColor: 'var(--border)', background: '#000' }}
        controls
        preload="none"
        playsInline
        poster={poster ?? undefined}
        aria-label="Two-minute walkthrough of the ordering app, using demo data"
      >
        <source src={src} type="video/mp4" />
      </video>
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
