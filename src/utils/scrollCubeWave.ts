export const SCROLL_CUBE_COUNT = 10;
export const SCROLL_CUBE_SIZE_PX = 26;
export const SCROLL_CUBE_HALF_PX = 13;
export const SCROLL_DAMPING_LAMBDA = 6.5; // ~600ms smooth settle after scroll stops

export type CubeIconKind =
  | 'alpha'
  | 'sparkle'
  | 'crown'
  | 'bolt'
  | 'diamond'
  | 'star'
  | 'flame'
  | 'prism'
  | 'shield'
  | 'nib';

export interface ScrollCubePose {
  index: number;
  x: number;
  y: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  icon: CubeIconKind;
  edgeSlot: 0 | 1 | 2;
}

const CUBE_ICONS: ReadonlyArray<CubeIconKind> = [
  'alpha',
  'sparkle',
  'crown',
  'bolt',
  'diamond',
  'star',
  'flame',
  'prism',
  'shield',
  'nib',
];

/**
 * Exponential frame-rate-independent lerp damping so cubes keep gently
 * gliding and settling for ~600ms after scrolling stops.
 */
export function stepDampedScrollProgress(
  current: number,
  target: number,
  dtSec: number
): number {
  const safeDt = Math.max(0, Math.min(0.25, dtSec));
  if (safeDt === 0) return current;
  const alpha = 1 - Math.exp(-SCROLL_DAMPING_LAMBDA * safeDt);
  const next = current + (target - current) * alpha;
  if (Math.abs(target - next) < 0.0001) return target;
  return next;
}

/**
 * Converts window scrollY into continuous scrollProgress.
 */
export function computeTargetScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = Math.max(600, scrollHeight - viewportHeight);
  const safeY = Math.max(0, scrollY);
  // Scales smoothly across document travel (0 -> ~2.4+)
  return (safeY / maxScroll) * 2.2;
}

/**
 * Computes deterministic S-curve tumbling positions and 3-axis rotations
 * for all 10 compact 26px 3D cubes.
 */
export function computeScrollCubePoses(
  scrollProgress: number,
  viewportWidth: number,
  viewportHeight: number
): ScrollCubePose[] {
  const vw = Math.max(320, viewportWidth);
  const vh = Math.max(360, viewportHeight);

  return Array.from({ length: SCROLL_CUBE_COUNT }, (_, index) => {
    // Alternate left and right outer flanks so cubes frame smoked-glass cards cleanly
    const isLeft = index % 2 === 0;
    const laneOffset = Math.floor(index / 2); // 0..4
    const baseX = isLeft
      ? vw * (0.045 + laneOffset * 0.024)
      : vw * (0.91 - laneOffset * 0.024);

    // Exact S-wave horizontal path & modular vertical scroll drop
    const x = baseX + Math.sin(scrollProgress * 5 + index * 0.9) * 34;
    const rawY = index * 110 + scrollProgress * 420;
    const y = ((rawY % vh) + vh) % vh;

    // Smooth 3-axis tumbling driven by damped scrollProgress
    const rotateX = 24 + index * 28 + scrollProgress * (195 + index * 16);
    const rotateY = -18 + index * 34 + scrollProgress * (245 + index * 20);
    const rotateZ = 10 + index * 19 + scrollProgress * (110 + index * 11);

    return {
      index,
      x,
      y,
      rotateX,
      rotateY,
      rotateZ,
      icon: CUBE_ICONS[index % CUBE_ICONS.length],
      edgeSlot: (index % 3) as 0 | 1 | 2,
    };
  });
}
