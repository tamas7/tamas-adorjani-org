export interface AnimOpts {
  bgCol: string;
  fgCol: string;
  COLS: number;
  ROWS: number;
  CW_PX: number;
  CH_PX: number;
  RAMP: string;
  CW: number;
  CH: number;
}

export interface AnimationInstance {
  name: string;
  frame(t: number): void;
}

export type AnimationFactory = (
  ctx: CanvasRenderingContext2D,
  opts: AnimOpts,
) => AnimationInstance;
