export interface CardTiltAngles {
  rotateX: number;
  rotateY: number;
}

export const DEFAULT_TILE_MAX_TILT_DEG = 2.6;
export const DEFAULT_CARD_MAX_TILT_DEG = 1.4;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Computes subtle 3D perspective tilt angles (in degrees) from a pointer position
 * relative to a card's bounding box.
 */
export function computeCardTilt(
  width: number,
  height: number,
  localX: number,
  localY: number,
  maxTiltDeg: number = DEFAULT_TILE_MAX_TILT_DEG
): CardTiltAngles {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const safeMax = Math.max(0, maxTiltDeg);
  const nx = clamp((localX / width) * 2 - 1, -1, 1);
  const ny = clamp((localY / height) * 2 - 1, -1, 1);

  const rotateX = Number((-ny * safeMax).toFixed(2));
  const rotateY = Number((nx * safeMax).toFixed(2));
  return {
    rotateX: Object.is(rotateX, -0) ? 0 : rotateX,
    rotateY: Object.is(rotateY, -0) ? 0 : rotateY,
  };
}
