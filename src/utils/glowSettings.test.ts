import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampGlowIntensity,
  DEFAULT_GLOW_INTENSITY,
  formatGlowIntensityLabel,
  glowIntensityToMultiplier,
  MAX_GLOW_INTENSITY,
  MIN_GLOW_INTENSITY,
} from './glowSettings';

test('clamps neon glow intensity between 0% and 200% in 10% increments', () => {
  assert.equal(DEFAULT_GLOW_INTENSITY, 100);
  assert.equal(MIN_GLOW_INTENSITY, 0);
  assert.equal(MAX_GLOW_INTENSITY, 200);
  assert.equal(clampGlowIntensity(undefined), 100);
  assert.equal(clampGlowIntensity(NaN), 100);
  assert.equal(clampGlowIntensity(-40), 0);
  assert.equal(clampGlowIntensity(34), 30);
  assert.equal(clampGlowIntensity(136), 140);
  assert.equal(clampGlowIntensity(280), 200);
});

test('converts percent intensity to CSS multiplier and formats label', () => {
  assert.equal(glowIntensityToMultiplier(0), 0);
  assert.equal(glowIntensityToMultiplier(100), 1);
  assert.equal(glowIntensityToMultiplier(150), 1.5);
  assert.equal(glowIntensityToMultiplier(200), 2);
  assert.equal(formatGlowIntensityLabel(120), '120%');
});
