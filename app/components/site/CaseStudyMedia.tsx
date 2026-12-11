import Image from 'next/image';
import { LuPlay } from 'react-icons/lu';
import { CASE_STUDY_MEDIA } from '../../lib/site';

/**
 * Walkthrough video for the restaurant case study.
 * - mode="video": a real <video> that loads nothing until played (preload="none", no autoplay).
 * - mode="poster": just the poster image, for the home page teaser.
 * Until CASE_STUDY_MEDIA is filled in, both show a neutral placeholder frame.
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

  // Placeholder until the demo-data video and poster are supplied.
  return (
    <div
      className="relative w-full aspect-video rounded-2xl border overflow-hidden flex flex-col items-center justify-center gap-3 text-center px-6"
      style={{
        borderColor: 'var(--border)',
        background:
          'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-muted) 60%, var(--amber-light) 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <span
        className="relative h-14 w-14 rounded-full flex items-center justify-center shadow-md"
        style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}
        aria-hidden="true"
      >
        <LuPlay className="text-2xl ml-0.5" />
      </span>
      <p className="relative font-mono text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
        2-minute walkthrough · coming soon
      </p>
    </div>
  );
}
