import { drawLine } from './utils';
import type { AnimationFactory } from './types';

const N            = 42;
const CONNECT_DIST = 14; // char-cell units
const EDGE_CHARS   = ['.', ',', '-', '~', ':'];

export const particlesAnimation: AnimationFactory = (ctx, { bgCol, fgCol, COLS, ROWS, CW_PX, CH_PX, CW, CH }) => {
  type P = { x: number; y: number; vx: number; vy: number };

  const particles: P[] = Array.from({ length: N }, () => ({
    x:  Math.random() * COLS,
    y:  Math.random() * ROWS,
    vx: (Math.random() - 0.5) * 0.025,
    vy: (Math.random() - 0.5) * 0.015,
  }));

  let prevT = -1;

  ctx.font = `500 ${CH_PX * .9}px "DM Mono",monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const line = (ax: number, ay: number, bx: number, by: number, ch: string) =>
    drawLine(ctx, ax, ay, bx, by, ch, COLS, ROWS, CW_PX, CH_PX);

  return {
    name: 'Particles',
    frame(t) {
      const dt = prevT < 0 ? 0.003 : t - prevT;
      prevT = t;
      const speed = dt / 0.003;

      for (const p of particles) {
        p.x += p.vx * speed;
        p.y += p.vy * speed;
        if (p.x < 0) p.x += COLS; else if (p.x >= COLS) p.x -= COLS;
        if (p.y < 0) p.y += ROWS; else if (p.y >= ROWS) p.y -= ROWS;
      }

      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, CW, CH);
      ctx.fillStyle = fgCol;

      // Connections
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > CONNECT_DIST) continue;
          const intensity = 1 - dist / CONNECT_DIST;
          const ch = EDGE_CHARS[Math.floor(intensity * (EDGE_CHARS.length - 1))];
          line(particles[i].x, particles[i].y, particles[j].x, particles[j].y, ch);
        }
      }

      // Nodes on top
      for (const p of particles) {
        const col = Math.round(p.x), row = Math.round(p.y);
        if (col >= 0 && col < COLS && row >= 0 && row < ROWS)
          ctx.fillText('+', col * CW_PX + CW_PX / 2, row * CH_PX + CH_PX / 2);
      }
    },
  };
};
