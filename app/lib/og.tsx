import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

// Shared Open Graph card in the site's colours (dark slate + amber).
export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0F172A 0%, #162032 65%, #3a2a0b 100%)',
          color: '#F8FAFC',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#FBBF24',
            fontFamily: 'monospace',
          }}
        >
          {eyebrow}
        </div>
        <div style={{ display: 'flex', fontSize: 64, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#CBD5E1' }}>
          <span>Sahiru Wijesinghe</span>
          <span style={{ color: '#FBBF24' }}>{footer}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
