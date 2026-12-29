import test from 'node:test';
import assert from 'node:assert/strict';
import { computeRippleGeometry } from './liquidRipple';

test('computes ripple geometry covering the farthest corner from tap point', () => {
  const rect = { left: 100, top: 200, width: 120, height: 40 };
  const center = computeRippleGeometry(rect, 160, 220);
  assert.equal(center.x, 60);
  assert.equal(center.y, 20);
  assert.ok(center.size >= Math.ceil(Math.hypot(60, 20) * 2));

  const corner = computeRippleGeometry(rect, 100, 200);
  assert.equal(corner.x, 0);
  assert.equal(corner.y, 0);
  assert.ok(corner.size >= Math.ceil(Math.hypot(120, 40) * 2));
});

test('clamps out-of-bounds pointer coordinates and caps oversized ripples', () => {
  const clamped = computeRippleGeometry({ left: 0, top: 0, width: 100, height: 40 }, -50, 999);
  assert.equal(clamped.x, 0);
  assert.equal(clamped.y, 40);

  const huge = computeRippleGeometry({ left: 0, top: 0, width: 900, height: 400 }, 450, 200);
  assert.equal(huge.size, 360);
});
