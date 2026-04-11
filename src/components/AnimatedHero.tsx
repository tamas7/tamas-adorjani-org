import { createSignal, onMount, onCleanup, createEffect } from 'solid-js';
import { terrainAnimation   } from './animations/terrain';
import { gridWarpAnimation  } from './animations/gridwarp';
import { rippleAnimation    } from './animations/ripple';
import { golAnimation       } from './animations/gol';
import { particlesAnimation } from './animations/particles';
import type { AnimationFactory } from './animations/types';

const ANIMATIONS: { factory: AnimationFactory; label: string }[] = [
  { factory: terrainAnimation,   label: 'Terrain'   },
  { factory: gridWarpAnimation,  label: 'Grid Warp' },
  { factory: rippleAnimation,    label: 'Ripple'    },
  { factory: golAnimation,       label: 'Life'      },
  { factory: particlesAnimation, label: 'Particles' },
];

export default function AnimatedHero() {
  let canvasRef!: HTMLCanvasElement;
  const [idx, setIdx] = createSignal(0);

  const prev = () => setIdx(i => (i - 1 + ANIMATIONS.length) % ANIMATIONS.length);
  const next = () => setIdx(i => (i + 1) % ANIMATIONS.length);

  onMount(() => {
    const canvas = canvasRef;
    const ctx    = canvas.getContext('2d')!;
    const isLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    const COLS=80, ROWS=36;
    const CW=1080, CH=720;
    const CW_PX=CW/COLS, CH_PX=CH/ROWS; // 13.5 × 20
    canvas.width=CW; canvas.height=CH;

    const opts = {
      bgCol: isLight ? '#F5F5F0' : '#000000',
      fgCol: isLight ? '#888888' : '#555555',
      COLS, ROWS, CW_PX, CH_PX,
      RAMP: ' .`,-~:;=+oO0#@',
      CW, CH,
    };

    createEffect(() => {
      const current = idx();
      let localRafId: number;
      let t = 0;
      const anim = ANIMATIONS[current].factory(ctx, opts);

      function frame() {
        t += 0.003;
        anim.frame(t);
        localRafId = requestAnimationFrame(frame);
      }
      localRafId = requestAnimationFrame(frame);

      onCleanup(() => cancelAnimationFrame(localRafId));
    });
  });

  return (
    <div class="ascii-wrap">
      <canvas ref={canvasRef} />
      <div class="ascii-name">
        <span class="ascii-name-first">TAMÁS</span>
        <span class="ascii-name-last">ADORJÁNI</span>
      </div>
      <div class="anim-switcher">
        <button class="anim-arrow" onClick={prev} aria-label="Previous animation">←</button>
        <div class="anim-dots">
          {ANIMATIONS.map((_, i) => (
            <span class={`anim-dot${i === idx() ? ' active' : ''}`} onClick={() => setIdx(i)} />
          ))}
        </div>
        <span class="anim-label">{ANIMATIONS[idx()].label}</span>
        <button class="anim-arrow" onClick={next} aria-label="Next animation">→</button>
      </div>
    </div>
  );
}
