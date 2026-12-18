import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScrollCubePoses,
  computeTargetScrollProgress,
  SCROLL_CUBE_COUNT,
  SCROLL_CUBE_SIZE_PX,
  stepDampedScrollProgress,
} from './scrollCubeWave';

test('renders exact 10 compact 26px 3D cubes', () => {
  assert.equal(SCROLL_CUBE_COUNT, 10);
  assert.equal(SCROLL_CUBE_SIZE_PX, 26);

  const poses = computeScrollCubePoses(0, 1440, 900);
  assert.equal(poses.length, 10);
  for (const pose of poses) {
    assert.ok(pose.y >= 0 && pose.y < 900);
  }
});

test('horizontal path follows exact S-curve formula and vertical path wraps modulo viewportHeight', () => {
  const vh = 844;
  const vw = 390;
  const p = 1.2;
  const poses = computeScrollCubePoses(p, vw, vh);

  const p0 = poses[0];
  const expectedBaseX0 = vw * 0.045;
  const expectedX0 = expectedBaseX0 + Math.sin(p * 5 + 0 * 0.9) * 34;
  const expectedY0 = (0 * 110 + p * 420) % vh;
  assert.ok(Math.abs(p0.x - expectedX0) < 1e-6);
  assert.ok(Math.abs(p0.y - expectedY0) < 1e-6);

  const p3 = poses[3];
  const expectedY3 = (3 * 110 + p * 420) % vh;
  assert.ok(Math.abs(p3.y - expectedY3) < 1e-6);

  // Tumble rotates across all 3 axes when scroll advances
  const posesNext = computeScrollCubePoses(p + 0.5, vw, vh);
  assert.notEqual(posesNext[0].rotateX, p0.rotateX);
  assert.notEqual(posesNext[0].rotateY, p0.rotateY);
  assert.notEqual(posesNext[0].rotateZ, p0.rotateZ);
});

test('damped scroll progress settles smoothly over ~600ms', () => {
  let current = 0;
  const target = 1.0;

  // After ~300ms (~18 frames at 60fps), should be smoothly mid-settle (~85%)
  for (let i = 0; i < 18; i++) {
    current = stepDampedScrollProgress(current, target, 1 / 60);
  }
  assert.ok(current > 0.75 && current < 0.96, `Expected mid-settle, got ${current}`);

  // After ~600ms total (~36 frames), should be nearly settled (>97%)
  for (let i = 0; i < 18; i++) {
    current = stepDampedScrollProgress(current, target, 1 / 60);
  }
  assert.ok(current > 0.97, `Expected ~600ms settle, got ${current}`);
});

test('computeTargetScrollProgress scales cleanly from scrollY', () => {
  assert.equal(computeTargetScrollProgress(0, 2000, 900), 0);
  const mid = computeTargetScrollProgress(550, 2000, 900);
  assert.ok(mid > 1.0 && mid < 1.2);
});
