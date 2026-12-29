export const MIN_GLOW_INTENSITY = 0;
export const MAX_GLOW_INTENSITY = 200;
export const DEFAULT_GLOW_INTENSITY = 100;
export const GLOW_INTENSITY_STEP = 10;
export const GLOW_STORAGE_KEY = 'sf_neon_glow_intensity';

export function clampGlowIntensity(value: number | undefined | null): number {
  if (value === undefined || value === null || !Number.isFinite(value)) {
    return DEFAULT_GLOW_INTENSITY;
  }
  const rounded = Math.round(value / GLOW_INTENSITY_STEP) * GLOW_INTENSITY_STEP;
  return Math.max(MIN_GLOW_INTENSITY, Math.min(MAX_GLOW_INTENSITY, rounded));
}

export function glowIntensityToMultiplier(percent: number): number {
  const clamped = clampGlowIntensity(percent);
  return Number((clamped / 100).toFixed(2));
}

export function formatGlowIntensityLabel(percent: number): string {
  return `${clampGlowIntensity(percent)}%`;
}

export function readStoredGlowIntensity(): number {
  try {
    const raw = localStorage.getItem(GLOW_STORAGE_KEY);
    if (raw === null || raw.trim() === '') return DEFAULT_GLOW_INTENSITY;
    return clampGlowIntensity(Number(raw));
  } catch {
    return DEFAULT_GLOW_INTENSITY;
  }
}
