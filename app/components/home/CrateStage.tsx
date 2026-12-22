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
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<{ scene?: string; note?: string }>({});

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
      const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-scene]'));
      let crates: CrateScene;
      try {
        crates = createCrateScene(surface, {
          first: steps[0].dataset.scene as SceneName,
          reducedMotion,
          onFirstFrame: () => setReady(true),
          onFrame: (bottom) => root.style.setProperty('--crates-end', `${Math.round(bottom)}px`),
        });
      } catch {
        return; // No WebGL: the page reads fine without the crates.
      }
      const sideBySide = window.matchMedia(SIDE_BY_SIDE);
      const pick = () => {
        // Halfway down the part of the screen where the text is read.
        const line = window.innerHeight * (sideBySide.matches ? 0.55 : 0.73);
        let active = steps.filter((s) => s.getBoundingClientRect().top <= line).pop() ?? steps[0];
        // Beside the text, crates wait until whatever is on their side has scrolled away.
        const side = steps[0].querySelector('.hero-side');
        if (side && sideBySide.matches && side.getBoundingClientRect().bottom > window.innerHeight * 0.16) active = steps[0];
        const { scene: name, note } = active.dataset;
        crates.scroll(Math.max(0, -root.getBoundingClientRect().top));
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
      });
    };
    start();

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={wrap} className="stage" data-showing={step.scene}>
      <div className="stage-pins">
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
