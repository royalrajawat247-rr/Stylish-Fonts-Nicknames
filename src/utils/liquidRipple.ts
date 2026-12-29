export interface RippleGeometry {
  x: number;
  y: number;
  size: number;
}

/**
 * Computes expanding concentric water-ripple origin & diameter so the wave
 * covers the farthest corner of the tapped button, chip, or dock tab.
 */
export function computeRippleGeometry(
  rect: { left: number; top: number; width: number; height: number },
  clientX: number,
  clientY: number
): RippleGeometry {
  const safeW = Math.max(24, rect.width);
  const safeH = Math.max(24, rect.height);
  const localX = Math.max(0, Math.min(safeW, clientX - rect.left));
  const localY = Math.max(0, Math.min(safeH, clientY - rect.top));

  const dx = Math.max(localX, safeW - localX);
  const dy = Math.max(localY, safeH - localY);
  const radius = Math.sqrt(dx * dx + dy * dy);
  const size = Math.max(56, Math.min(360, Math.ceil(radius * 2)));

  return {
    x: Number(localX.toFixed(1)),
    y: Number(localY.toFixed(1)),
    size,
  };
}
