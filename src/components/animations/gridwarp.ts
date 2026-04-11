import type { AnimationFactory } from './types';

// Spacing between grid nodes (in character cells)
const SPC_X = 5;
const SPC_Y = 3;

export const gridWarpAnimation: AnimationFactory = (ctx, { bgCol, fgCol, COLS, ROWS, CW_PX, CH_PX, CW, CH }) => {
  const GW = Math.floor(COLS / SPC_X) + 2;
  const GH = Math.floor(ROWS / SPC_Y) + 2;

  ctx.font = `500 ${CH_PX * .9}px "DM Mono",monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Pre-compute displaced positions for each grid node
  const dispX = new Float32Array(GW * GH);
  const dispY = new Float32Array(GW * GH);

  const drawLine = (ax: number, ay: number, bx: number, by: number) => {
    let x0=Math.round(ax), y0=Math.round(ay), x1=Math.round(bx), y1=Math.round(by);
    const dx=Math.abs(x1-x0), dy=Math.abs(y1-y0), sx=x0<x1?1:-1, sy=y0<y1?1:-1;
    let e = dx - dy;
    for (let i = 0; i < 200; i++) {
      if (x0 >= 0 && x0 < COLS && y0 >= 0 && y0 < ROWS)
        ctx.fillText('.', x0 * CW_PX + CW_PX / 2, y0 * CH_PX + CH_PX / 2);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * e;
      if (e2 > -dy) { e -= dy; x0 += sx; }
      if (e2 <  dx) { e += dx; y0 += sy; }
    }
  };

  return {
    name: 'Grid Warp',
    frame(t) {
      // Compute displaced positions
      for (let gy = 0; gy < GH; gy++) {
        for (let gx = 0; gx < GW; gx++) {
          const bx = (gx - 1) * SPC_X;
          const by = (gy - 1) * SPC_Y;
          const dx = Math.sin(by * 0.22 + t * 1.1) * 2.5
                   + Math.sin(bx * 0.18 - t * 0.6) * 1.5;
          const dy = Math.sin(bx * 0.20 + t * 0.8) * 1.5
                   + Math.sin(by * 0.15 - t * 1.3);
          dispX[gy * GW + gx] = bx + dx;
          dispY[gy * GW + gx] = by + dy;
        }
      }

      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, CW, CH);
      ctx.fillStyle = fgCol;

      // Draw grid edges
      for (let gy = 0; gy < GH; gy++) {
        for (let gx = 0; gx < GW; gx++) {
          const ax = dispX[gy * GW + gx];
          const ay = dispY[gy * GW + gx];
          if (gx + 1 < GW) drawLine(ax, ay, dispX[gy * GW + gx + 1], dispY[gy * GW + gx + 1]);
          if (gy + 1 < GH) drawLine(ax, ay, dispX[(gy + 1) * GW + gx], dispY[(gy + 1) * GW + gx]);
        }
      }

      // Draw nodes on top
      for (let gy = 0; gy < GH; gy++) {
        for (let gx = 0; gx < GW; gx++) {
          const col = Math.round(dispX[gy * GW + gx]);
          const row = Math.round(dispY[gy * GW + gx]);
          if (col >= 0 && col < COLS && row >= 0 && row < ROWS)
            ctx.fillText('+', col * CW_PX + CW_PX / 2, row * CH_PX + CH_PX / 2);
        }
      }
    },
  };
};
