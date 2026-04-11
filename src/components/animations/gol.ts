import type { AnimationFactory } from './types';

const UPDATE_INTERVAL = 0.12;
const ALIVE_CHARS = ['.', ',', ':', '+', 'o', 'O', '#', '@'];

export const golAnimation: AnimationFactory = (ctx, { bgCol, fgCol, COLS, ROWS, CW_PX, CH_PX, CW, CH }) => {
  const N = COLS * ROWS;

  const alive     = new Uint8Array(N);
  const prevAlive = new Uint8Array(N);
  const age       = new Uint16Array(N);
  const nextAlive = new Uint8Array(N);
  const nextAge   = new Uint16Array(N);

  const seed = (density = 0.30) => {
    for (let i = 0; i < N; i++) { alive[i] = Math.random() < density ? 1 : 0; age[i] = 0; }
    prevAlive.set(alive);
  };
  seed();

  let prevT      = -1;
  let acc        = 0;
  let prevPop    = -1;
  let staleTicks = 0;

  const at = (col: number, row: number) =>
    ((row + ROWS) % ROWS) * COLS + ((col + COLS) % COLS);

  const step = () => {
    let pop = 0;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const n =
          alive[at(col-1,row-1)] + alive[at(col,row-1)] + alive[at(col+1,row-1)] +
          alive[at(col-1,row  )]                         + alive[at(col+1,row  )] +
          alive[at(col-1,row+1)] + alive[at(col,row+1)] + alive[at(col+1,row+1)];
        const i = row * COLS + col;
        const cur = alive[i];
        const survives = cur && (n === 2 || n === 3);
        const born     = !cur && n === 3;
        nextAlive[i] = (survives || born) ? 1 : 0;
        nextAge[i]   = nextAlive[i] ? (cur ? Math.min(age[i] + 1, ALIVE_CHARS.length - 1) : 0) : 0;
        if (nextAlive[i]) pop++;
      }
    }
    prevAlive.set(alive);
    alive.set(nextAlive);
    age.set(nextAge);

    if (pop === prevPop) staleTicks++; else staleTicks = 0;
    prevPop = pop;
    if (staleTicks > 8 || pop < N * 0.01) seed();
  };

  ctx.font = `500 ${CH_PX * .9}px "DM Mono",monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  return {
    name: 'Life',
    frame(t: number) {
      if (prevT < 0) { prevT = t; }
      acc += t - prevT;
      prevT = t;

      while (acc >= UPDATE_INTERVAL) { step(); acc -= UPDATE_INTERVAL; }

      // Interpolation factor: 0 = just ticked, 1 = about to tick
      const p = Math.min(acc / UPDATE_INTERVAL, 1);

      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, CW, CH);
      ctx.fillStyle = fgCol;

      // Pass 1 — stable alive cells (alpha = 1)
      ctx.globalAlpha = 1;
      for (let i = 0; i < N; i++) {
        if (!alive[i] || !prevAlive[i]) continue;
        const col = i % COLS, row = (i / COLS) | 0;
        ctx.fillText(ALIVE_CHARS[age[i]], col*CW_PX+CW_PX/2, row*CH_PX+CH_PX/2);
      }

      // Pass 2 — just born (fade in)
      ctx.globalAlpha = p;
      for (let i = 0; i < N; i++) {
        if (!alive[i] || prevAlive[i]) continue;
        const col = i % COLS, row = (i / COLS) | 0;
        ctx.fillText(ALIVE_CHARS[0], col*CW_PX+CW_PX/2, row*CH_PX+CH_PX/2);
      }

      // Pass 3 — just died (fade out)
      ctx.globalAlpha = 1 - p;
      for (let i = 0; i < N; i++) {
        if (alive[i] || !prevAlive[i]) continue;
        const col = i % COLS, row = (i / COLS) | 0;
        ctx.fillText('.', col*CW_PX+CW_PX/2, row*CH_PX+CH_PX/2);
      }

      ctx.globalAlpha = 1;
    },
  };
};
