import type { AnimationFactory } from './types';

const SOURCES = [
  { x: 0.25, y: 0.30 },
  { x: 0.75, y: 0.65 },
  { x: 0.50, y: 0.20 },
  { x: 0.15, y: 0.70 },
  { x: 0.85, y: 0.35 },
];

export const rippleAnimation: AnimationFactory = (ctx, { bgCol, fgCol, COLS, ROWS, CW_PX, CH_PX, RAMP, CW, CH }) => {
  const buf = new Float32Array(COLS * ROWS);

  // Convert source positions to character-cell coordinates
  const srcs = SOURCES.map(s => ({ x: s.x * COLS, y: s.y * ROWS }));

  ctx.font = `500 ${CH_PX * .9}px "DM Mono",monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  return {
    name: 'Ripple',
    frame(t) {
      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          let val = 0;
          for (const s of srcs) {
            const dx = col - s.x;
            const dy = (row - s.y) * (CW_PX / CH_PX); // correct for non-square cells
            const dist = Math.sqrt(dx*dx + dy*dy);
            val += Math.sin(dist * 0.55 - t * 3.5);
          }
          buf[row * COLS + col] = (val / srcs.length + 1) / 2;
        }
      }

      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, CW, CH);
      ctx.fillStyle = fgCol;

      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const v  = buf[row * COLS + col];
          if (v < 0.2) continue;
          const ch = RAMP[Math.min(RAMP.length-1, Math.floor(v * RAMP.length))];
          if (ch === ' ') continue;
          ctx.fillText(ch, col*CW_PX+CW_PX/2, row*CH_PX+CH_PX/2);
        }
      }
    },
  };
};
