export const SPORT_MOTO_MAX_DPR = 1.5;
export const SPORT_MOTO_OPACITY = 0.44;
export const SPORT_MOTO_LANE_Y_FRACTION = 0.78;
export const SPORT_MOTO_LAP_DURATION_SEC = 7.4;

export interface SportMotoPose {
  x: number;
  groundY: number;
  scale: number;
  wheelAngleRad: number;
  suspensionY: number;
  pitchRad: number;
  laneScrollPx: number;
  exhaustPulse: number;
}

export interface MotoSmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
}

export interface MotoMotionSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: '#FB923C' | '#34D399';
}

export function clampMotoDpr(dpr: number | undefined): number {
  if (!dpr || !Number.isFinite(dpr) || dpr <= 0) return 1;
  return Math.min(dpr, SPORT_MOTO_MAX_DPR);
}

/**
 * Computes the smooth horizontal cruise pose for the 3D sport motorcycle
 * riding left-to-right across a glowing horizontal lane inside the card.
 */
export function computeSportMotoPose(
  width: number,
  height: number,
  elapsedSec: number
): SportMotoPose {
  const safeW = Math.max(240, width);
  const safeH = Math.max(120, height);
  const t = Math.max(0, elapsedSec);

  // Scale gracefully with card height/width so bike feels substantial without overpowering controls
  const scaleFromH = safeH / 235;
  const scaleFromW = safeW / 540;
  const scale = Math.max(0.82, Math.min(1.38, Math.min(scaleFromH * 1.15, scaleFromW * 1.25)));

  const wrapPad = 175 * scale;
  const travelSpan = safeW + wrapPad * 2;
  // Start centered-left at t=0 so even first paint / reduced-motion looks dramatic
  const phase = (0.34 + t / SPORT_MOTO_LAP_DURATION_SEC) % 1;
  const x = phase * travelSpan - wrapPad;

  const groundY = safeH * SPORT_MOTO_LANE_Y_FRACTION;
  const wheelAngleRad = t * 15.5;
  const suspensionY = Math.sin(t * 7.2) * 0.9;
  const pitchRad = -0.018 + Math.sin(t * 3.6) * 0.012;
  const laneScrollPx = (t * 210) % 64;
  const exhaustPulse = 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(t * 14));

  return {
    x,
    groundY,
    scale,
    wheelAngleRad,
    suspensionY,
    pitchRad,
    laneScrollPx,
    exhaustPulse,
  };
}

/**
 * Advances active exhaust smoke puffs in-place and removes expired entries.
 */
export function stepSmokePuffs(puffs: MotoSmokePuff[], dt: number): void {
  const safeDt = Math.max(0, Math.min(0.1, dt));
  for (let i = puffs.length - 1; i >= 0; i--) {
    const p = puffs[i];
    p.life += safeDt;
    if (p.life >= p.maxLife) {
      puffs.splice(i, 1);
      continue;
    }
    const progress = p.life / p.maxLife;
    p.x += p.vx * safeDt;
    p.y += p.vy * safeDt;
    p.vx *= 0.96;
    p.radius = p.radius + (p.maxRadius - p.radius) * Math.min(1, safeDt * 4.5 + progress * 0.04);
  }
}

/**
 * Advances trailing orange (#FB923C) & emerald (#34D399) sparks in-place.
 */
export function stepMotionSparks(sparks: MotoMotionSpark[], dt: number): void {
  const safeDt = Math.max(0, Math.min(0.1, dt));
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.life += safeDt;
    if (s.life >= s.maxLife) {
      sparks.splice(i, 1);
      continue;
    }
    s.x += s.vx * safeDt;
    s.y += s.vy * safeDt;
    s.vy += 58 * safeDt;
  }
}
