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

  const drawLine = (ax: number, ay: number, bx: number, by: number, ch: string) => {
    let x0=Math.round(ax), y0=Math.round(ay), x1=Math.round(bx), y1=Math.round(by);
    const dx=Math.abs(x1-x0), dy=Math.abs(y1-y0), sx=x0<x1?1:-1, sy=y0<y1?1:-1;
    let e = dx - dy;
    for (let i = 0; i < 500; i++) {
      if (x0 >= 0 && x0 < COLS && y0 >= 0 && y0 < ROWS)
        ctx.fillText(ch, x0 * CW_PX + CW_PX / 2, y0 * CH_PX + CH_PX / 2);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * e;
      if (e2 > -dy) { e -= dy; x0 += sx; }
      if (e2 <  dx) { e += dx; y0 += sy; }
    }
  };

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
          drawLine(particles[i].x, particles[i].y, particles[j].x, particles[j].y, ch);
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
