'use client';

import { useEffect, useRef, useState } from 'react';
import type { SceneName } from './formations';
import type { CrateScene } from './scene';

const TEXT = 'a, button, p, h1, h2, h3, li li';

/**
 * Holds the 3D crates still while its children scroll past: behind them on
 * wide screens, in a strip above them on phones.
 * Children marked with data-scene pick the formation, and data-note is a
 * caption that stays with the crates. The drawing is
 * decoration: all the content is in the children and works without it.
 */
export default function CrateStage({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<CrateScene | null>(null);
  const [ready, setReady] = useState(false);
  const [playful, setPlayful] = useState(false);
  const [step, setStep] = useState<{ scene?: string; note?: string }>({ scene: 'name' });

  useEffect(() => {
    const root = wrap.current;
    const surface = canvas.current;
    if (!root || !surface) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: (() => void)[] = [];
    let cancelled = false;

    const start = async () => {
      const { createCrateScene, SIDE_BY_SIDE } = await import('./scene');
      if (cancelled) return;
      let crates: CrateScene;
      try {
        crates = createCrateScene(surface, {
          reducedMotion,
          onFirstFrame: () => setReady(true),
          onFrame: (bottom) => root.style.setProperty('--crates-end', `${Math.round(bottom)}px`),
        });
      } catch {
        return; // No WebGL: the page reads fine without the crates.
      }
      scene.current = crates;
      setPlayful(!reducedMotion);

      const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-scene]'));
      const sideBySide = window.matchMedia(SIDE_BY_SIDE);
      const pick = () => {
        // Halfway down the part of the screen where the text is read.
        const line = window.innerHeight * (sideBySide.matches ? 0.55 : 0.73);
        const active = steps.filter((s) => s.getBoundingClientRect().top <= line).pop() ?? steps[0];
        const { scene: name, note } = active.dataset;
        crates.show(name as SceneName);
        setStep((was) => (was.scene === name ? was : { scene: name, note }));
      };
      const theme = () => crates.setTheme(document.documentElement.getAttribute('data-theme') === 'dark');
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const over = crates.point(e.clientX, e.clientY) && !(e.target as Element).closest?.(TEXT);
        root.style.cursor = over ? 'pointer' : '';
      };
      const click = (e: MouseEvent) => {
        if (!(e.target as Element).closest(TEXT)) crates.hit(e.clientX, e.clientY);
      };
      theme();
      pick();
      window.addEventListener('scroll', pick, { passive: true });
      window.addEventListener('pointermove', move, { passive: true });
      root.addEventListener('click', click);

      const sizes = new ResizeObserver(() => crates.resize());
      sizes.observe(surface);
      const themes = new MutationObserver(theme);
      themes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      const view = new IntersectionObserver(([entry]) => crates.setRunning(entry.isIntersecting));
      view.observe(surface);

      cleanups.push(() => {
        window.removeEventListener('scroll', pick);
        window.removeEventListener('pointermove', move);
        root.removeEventListener('click', click);
        sizes.disconnect();
        themes.disconnect();
        view.disconnect();
        crates.dispose();
        scene.current = null;
      });
    };
    start();

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={wrap} className="stage">
      <div className="stage-pins">
        {playful && step.scene === 'name' && (
          <button type="button" className="knock" onClick={() => scene.current?.knock()}>
            Knock it over
          </button>
        )}
        {step.note && (
          <p key={step.scene} className="scene-note">
            {step.note}
          </p>
        )}
      </div>
      <div className="stage-view" aria-hidden="true">
        <canvas ref={canvas} className={ready ? 'is-ready' : ''} />
      </div>
      <div className="stage-content">{children}</div>
    </div>
  );
}
