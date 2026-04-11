/** Bresenham line rasteriser — draws `ch` at each cell along the line. */
export function drawLine(
  ctx: CanvasRenderingContext2D,
  ax: number, ay: number,
  bx: number, by: number,
  ch: string,
  COLS: number, ROWS: number,
  CW_PX: number, CH_PX: number,
) {
  let x0=Math.round(ax), y0=Math.round(ay), x1=Math.round(bx), y1=Math.round(by);
  const dx=Math.abs(x1-x0), dy=Math.abs(y1-y0), sx=x0<x1?1:-1, sy=y0<y1?1:-1;
  let e = dx - dy;
  while (true) {
    if (x0 >= 0 && x0 < COLS && y0 >= 0 && y0 < ROWS)
      ctx.fillText(ch, x0 * CW_PX + CW_PX / 2, y0 * CH_PX + CH_PX / 2);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * e;
    if (e2 > -dy) { e -= dy; x0 += sx; }
    if (e2 <  dx) { e += dx; y0 += sy; }
  }
}
