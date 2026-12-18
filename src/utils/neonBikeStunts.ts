export const MAX_BIKE_CANVAS_DPR = 1.5;
export const LANE_Y_FRACTIONS = [0.18, 0.42, 0.66, 0.88] as const;
export const MIN_HORIZONTAL_SPACING_FRACTION = 0.38;

export type BikeStuntKind =
  | 'front-wheelie'
  | 'stoppie-endo'
  | 'power-wheelie-spark'
  | 'tuck-mini-hop';

export type BikePivotMode = 'center' | 'rear' | 'front';

export interface NeonBikeSpec {
  id: 'cyan' | 'orange' | 'purple' | 'emerald';
  name: string;
  laneIndex: 0 | 1 | 2 | 3;
  laneYFraction: number;
  staggerFraction: number;
  primaryHex: string;
  secondaryHex: string;
  highlightHex: string;
  stunt: BikeStuntKind;
}

export const NEON_BIKES: readonly NeonBikeSpec[] = [
  {
    id: 'cyan',
    name: 'Neon Cyan',
    laneIndex: 0,
    laneYFraction: LANE_Y_FRACTIONS[0],
    staggerFraction: 0.0,
    primaryHex: '#22D3EE',
    secondaryHex: '#06B6D4',
    highlightHex: '#CFFAFE',
    stunt: 'front-wheelie',
  },
  {
    id: 'orange',
    name: 'Solar Orange',
    laneIndex: 1,
    laneYFraction: LANE_Y_FRACTIONS[1],
    staggerFraction: 0.25,
    primaryHex: '#FB923C',
    secondaryHex: '#F97316',
    highlightHex: '#FEF08A',
    stunt: 'stoppie-endo',
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    laneIndex: 2,
    laneYFraction: LANE_Y_FRACTIONS[2],
    staggerFraction: 0.5,
    primaryHex: '#C084FC',
    secondaryHex: '#A855F7',
    highlightHex: '#F3E8FF',
    stunt: 'power-wheelie-spark',
  },
  {
    id: 'emerald',
    name: 'Emerald Gold',
    laneIndex: 3,
    laneYFraction: LANE_Y_FRACTIONS[3],
    staggerFraction: 0.75,
    primaryHex: '#10B981',
    secondaryHex: '#FACC15',
    highlightHex: '#FEF9C3',
    stunt: 'tuck-mini-hop',
  },
];

export interface BikeStuntPose {
  id: NeonBikeSpec['id'];
  laneIndex: number;
  x: number;
  laneY: number;
  yOffset: number;
  pitchDeg: number;
  pivotMode: BikePivotMode;
  wheelAngleRad: number;
  exhaustIntensity: number;
  brakeGlow: number;
  sparkIntensity: number;
  tuckAmount: number;
  speedRatio: number;
  passProgress: number;
}

export function clampBikeDpr(dpr: number | undefined): number {
  if (!dpr || !Number.isFinite(dpr) || dpr <= 0) return 1;
  return Math.min(dpr, MAX_BIKE_CANVAS_DPR);
}

export function easeInOutSine(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return -(Math.cos(Math.PI * c) - 1) / 2;
}

export function smoothPulse(u: number, start: number, peakStart: number, peakEnd: number, end: number): number {
  if (u <= start || u >= end) return 0;
  if (u < peakStart) return easeInOutSine((u - start) / (peakStart - start));
  if (u <= peakEnd) return 1;
  return 1 - easeInOutSine((u - peakEnd) / (end - peakEnd));
}

/**
 * Virtual loop width >= 1.72x canvas width so 4 staggered bikes at 0.25 loop intervals
 * keep >= 43% of canvas width (> 38% min) separation and wrap seamlessly off-screen.
 */
export function getTrackMetrics(canvasWidth: number): {
  safeWidth: number;
  loopWidth: number;
  wrapPad: number;
} {
  const safeWidth = Math.max(240, canvasWidth);
  const loopWidth = Math.max(safeWidth * 1.72, safeWidth + 220);
  const wrapPad = (loopWidth - safeWidth) * 0.5;
  return { safeWidth, loopWidth, wrapPad };
}

/**
 * Computes exact non-overlapping 4-lane poses at elapsed time (seconds).
 * All 4 bikes share a matched fleet loop period so horizontal spacing never collapses.
 */
export function computeNeonBikePoses(
  canvasWidth: number,
  canvasHeight: number,
  elapsedSec: number
): BikeStuntPose[] {
  const { safeWidth, loopWidth, wrapPad } = getTrackMetrics(canvasWidth);
  const safeHeight = Math.max(120, canvasHeight);
  const t = Math.max(0, elapsedSec);

  // Full seamless lap takes ~8.8s across loopWidth (~180-220 px/s feeling)
  const fleetLoopHz = 1 / 8.8;
  const initialPhase = 0.22;

  return NEON_BIKES.map((bike) => {
    const laneY = safeHeight * bike.laneYFraction;
    const baseU = (initialPhase + bike.staggerFraction + t * fleetLoopHz) % 1;

    let modulatedU = baseU;
    let pitchDeg = 0;
    let pivotMode: BikePivotMode = 'center';
    let yOffset = 0;
    let exhaustIntensity = 0.35;
    let brakeGlow = 0;
    let sparkIntensity = 0;
    let tuckAmount = 0;
    let speedRatio = 1;

    // Pass progress across visible canvas [0..1]
    const rawXBase = baseU * loopWidth - wrapPad;
    const passProgress = Math.max(0, Math.min(1, rawXBase / safeWidth));

    if (bike.stunt === 'front-wheelie') {
      // Bike 1 (Neon Cyan): smooth nose-up wheelie (-26 deg around rear axle) + cyan exhaust streak
      const wheelieEnvelope = 0.62 + 0.38 * (0.5 + 0.5 * Math.sin(t * 2.1));
      pitchDeg = -26 * wheelieEnvelope;
      pivotMode = 'rear';
      exhaustIntensity = 0.72 + 0.28 * wheelieEnvelope;
    } else if (bike.stunt === 'stoppie-endo') {
      // Bike 2 (Solar Orange): brief deceleration -> +24 deg rear-wheel stoppie on front axle -> brake glow -> smooth landing & re-acceleration
      // Center stunt nicely while Bike 2 is traversing the visible card band (u in [0.22, 0.78])
      const endoLift = smoothPulse(baseU, 0.3, 0.42, 0.52, 0.64);
      // Bounded phase offset keeps speed slowdown & catch-up zero-net without hurting >= 38% spacing
      const decelShift = -0.014 * Math.sin(Math.min(1, Math.max(0, (baseU - 0.26) / 0.44)) * Math.PI * 2);
      modulatedU = (baseU + decelShift + 1) % 1;
      pitchDeg = 24 * endoLift;
      pivotMode = 'front';
      brakeGlow = smoothPulse(baseU, 0.26, 0.36, 0.53, 0.62);
      speedRatio = 1 - 0.45 * endoLift;
      exhaustIntensity = 0.25 + 0.5 * (1 - endoLift);
    } else if (bike.stunt === 'power-wheelie-spark') {
      // Bike 3 (Royal Purple): steady -22 deg power wheelie balance on rear axle + purple tire-spin sparks
      const microBalance = Math.sin(t * 4.2) * 1.4;
      pitchDeg = -22 + microBalance;
      pivotMode = 'rear';
      sparkIntensity = 0.88 + 0.12 * Math.sin(t * 9.5);
      exhaustIntensity = 0.65;
    } else {
      // Bike 4 (Emerald Gold): high-speed racing tuck + clean low wheelie & mini hop on each pass
      const hopPhase = smoothPulse(baseU, 0.36, 0.46, 0.52, 0.64);
      tuckAmount = 1 - hopPhase * 0.55;
      pitchDeg = -12 * hopPhase;
      pivotMode = 'rear';
      yOffset = -6.5 * Math.sin(hopPhase * Math.PI * 0.5);
      speedRatio = 1.15;
      exhaustIntensity = 0.85;
    }

    const x = modulatedU * loopWidth - wrapPad;
    const wheelAngleRad = t * 14 * speedRatio;

    return {
      id: bike.id,
      laneIndex: bike.laneIndex,
      x,
      laneY,
      yOffset,
      pitchDeg,
      pivotMode,
      wheelAngleRad,
      exhaustIntensity,
      brakeGlow,
      sparkIntensity,
      tuckAmount,
      speedRatio,
      passProgress,
    };
  });
}

/**
 * Computes minimum circular horizontal spacing between any two riders as a fraction of canvasWidth.
 */
export function computeMinPairwiseSpacingFraction(
  poses: readonly BikeStuntPose[],
  canvasWidth: number
): number {
  const { safeWidth, loopWidth } = getTrackMetrics(canvasWidth);
  let minDistPx = Infinity;
  for (let i = 0; i < poses.length; i++) {
    for (let j = i + 1; j < poses.length; j++) {
      const rawDiff = Math.abs(poses[i].x - poses[j].x);
      const wrapDiff = Math.min(rawDiff, loopWidth - rawDiff);
      if (wrapDiff < minDistPx) {
        minDistPx = wrapDiff;
      }
    }
  }
  return minDistPx / safeWidth;
}
