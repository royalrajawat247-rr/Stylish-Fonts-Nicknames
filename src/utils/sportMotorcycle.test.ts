import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampMotoDpr,
  computeSportMotoPose,
  SPORT_MOTO_LAP_DURATION_SEC,
  SPORT_MOTO_MAX_DPR,
  SPORT_MOTO_OPACITY,
  stepMotionSparks,
  stepSmokePuffs,
  type MotoMotionSpark,
  type MotoSmokePuff,
} from './sportMotorcycle';

test('clamps DPR to 1.5 and locks balanced opacity between 0.32 and 0.45', () => {
  assert.equal(SPORT_MOTO_MAX_DPR, 1.5);
  assert.equal(clampMotoDpr(undefined), 1);
  assert.equal(clampMotoDpr(0), 1);
  assert.equal(clampMotoDpr(1.25), 1.25);
  assert.equal(clampMotoDpr(2), 1.5);
  assert.equal(clampMotoDpr(3.5), 1.5);
  assert.ok(SPORT_MOTO_OPACITY >= 0.32 && SPORT_MOTO_OPACITY <= 0.45);
});

test('sport motorcycle cruises smoothly across the full card width and wraps seamlessly', () => {
  const width = 640;
  const height = 240;
  let sawInside = false;
  let sawLeftOfCard = false;
  let sawRightOfCard = false;
  let prevWheel = -1;

  for (let i = 0; i <= 100; i++) {
    const t = (i / 100) * SPORT_MOTO_LAP_DURATION_SEC * 1.1;
    const pose = computeSportMotoPose(width, height, t);
    assert.ok(pose.scale >= 0.82 && pose.scale <= 1.38);
    assert.ok(pose.groundY > height * 0.6 && pose.groundY < height * 0.85);
    assert.ok(pose.wheelAngleRad > prevWheel);
    prevWheel = pose.wheelAngleRad;

    if (pose.x > 0 && pose.x < width) sawInside = true;
    if (pose.x < 0) sawLeftOfCard = true;
    if (pose.x > width) sawRightOfCard = true;
  }

  assert.equal(sawInside, true);
  assert.equal(sawLeftOfCard, true);
  assert.equal(sawRightOfCard, true);
});

test('smoke puffs and orange/emerald motion sparks advance and expire cleanly', () => {
  const puffs: MotoSmokePuff[] = [
    { x: 100, y: 120, vx: -60, vy: -8, radius: 3, maxRadius: 16, life: 0, maxLife: 0.5 },
  ];
  stepSmokePuffs(puffs, 0.1);
  assert.equal(puffs.length, 1);
  assert.ok(puffs[0].x < 100);
  assert.ok(puffs[0].radius > 3);
  stepSmokePuffs(puffs, 0.5); // clamped to 0.1
  stepSmokePuffs(puffs, 0.1);
  stepSmokePuffs(puffs, 0.1);
  stepSmokePuffs(puffs, 0.1);
  stepSmokePuffs(puffs, 0.1);
  assert.equal(puffs.length, 0);

  const sparks: MotoMotionSpark[] = [
    { x: 80, y: 150, vx: -90, vy: -20, life: 0, maxLife: 0.2, size: 1.5, color: '#FB923C' },
    { x: 82, y: 150, vx: -80, vy: -15, life: 0, maxLife: 0.35, size: 1.2, color: '#34D399' },
  ];
  stepMotionSparks(sparks, 0.08);
  assert.equal(sparks.length, 2);
  assert.ok(sparks[0].x < 80);
  stepMotionSparks(sparks, 0.1);
  stepMotionSparks(sparks, 0.1);
  assert.equal(sparks.length, 1);
  assert.equal(sparks[0].color, '#34D399');
});
