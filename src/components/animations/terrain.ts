import type { AnimationFactory } from './types';

export const terrainAnimation: AnimationFactory = (ctx, { bgCol, fgCol, COLS, ROWS, CW_PX, CH_PX, RAMP, CW, CH }) => {
  const buf = new Float32Array(COLS * ROWS);

  ctx.font = `500 ${CH_PX * .9}px "DM Mono",monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  return {
    name: 'Terrain',
    frame(t) {
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const x = (c / COLS) * Math.PI * 6;
          const y = (r / ROWS) * Math.PI * 4;
          const h = Math.sin(x       + t * 1.1)  * 0.30
                  + Math.sin(y * 0.9 - t * 0.8)  * 0.25
                  + Math.sin((x + y) * 0.5 + t * 0.7) * 0.20
                  + Math.sin((x - y) * 0.8 - t * 0.5) * 0.15
                  + Math.sin(x * 0.3 + y * 0.6 + t * 0.4) * 0.10;
          buf[r * COLS + c] = (h + 1) / 2;
        }
      }

      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, CW, CH);
      ctx.fillStyle = fgCol;

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const v = buf[r * COLS + c];
          if (v < 0.15) continue;
          const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
          if (ch === ' ') continue;
          ctx.fillText(ch, c * CW_PX + CW_PX / 2, r * CH_PX + CH_PX / 2);
        }
      }
    },
  };
};
