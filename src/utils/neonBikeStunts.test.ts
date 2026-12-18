import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampBikeDpr,
  computeMinPairwiseSpacingFraction,
  computeNeonBikePoses,
  LANE_Y_FRACTIONS,
  MAX_BIKE_CANVAS_DPR,
  MIN_HORIZONTAL_SPACING_FRACTION,
  NEON_BIKES,
} from './neonBikeStunts';

test('defines 4 distinct neon sports bikes on exact 18%, 42%, 66%, 88% lanes with DPR cap 1.5', () => {
  assert.equal(NEON_BIKES.length, 4);
  assert.deepEqual([...LANE_Y_FRACTIONS], [0.18, 0.42, 0.66, 0.88]);
  assert.deepEqual(
    NEON_BIKES.map((b) => b.id),
    ['cyan', 'orange', 'purple', 'emerald']
  );
  assert.equal(MAX_BIKE_CANVAS_DPR, 1.5);
  assert.equal(clampBikeDpr(1), 1);
  assert.equal(clampBikeDpr(3), 1.5);
  assert.equal(clampBikeDpr(undefined), 1);
});

test('locks each bike to its exact laneY and maintains >= 38% horizontal spacing across full loops', () => {
  const widths = [340, 640, 960];
  const height = 220;

  for (const width of widths) {
    for (let step = 0; step <= 240; step++) {
      const t = step * 0.1; // 0s to 24s (over 2.7 full laps)
      const poses = computeNeonBikePoses(width, height, t);

      assert.equal(poses.length, 4);
      poses.forEach((pose, idx) => {
        assert.ok(Math.abs(pose.laneY - height * LANE_Y_FRACTIONS[idx]) < 1e-6);
      });

      const minSpacing = computeMinPairwiseSpacingFraction(poses, width);
      assert.ok(
        minSpacing >= MIN_HORIZONTAL_SPACING_FRACTION,
        `Expected >= ${MIN_HORIZONTAL_SPACING_FRACTION}, got ${minSpacing} at width=${width}, t=${t}`
      );
    }
  }
});

test('each bike executes its signature stunt physics cleanly', () => {
  let maxCyanWheelieAbs = 0;
  let maxOrangeStoppie = 0;
  let maxBrakeGlow = 0;
  let purpleMinPitch = 0;
  let purpleMaxPitch = -100;
  let minEmeraldHop = 0;
  let emeraldLowWheelieAbs = 0;

  for (let step = 0; step <= 180; step++) {
    const t = step * 0.05;
    const [cyan, orange, purple, emerald] = computeNeonBikePoses(760, 220, t);

    assert.equal(cyan.pivotMode, 'rear');
    assert.ok(cyan.exhaustIntensity >= 0.7);
    maxCyanWheelieAbs = Math.max(maxCyanWheelieAbs, Math.abs(cyan.pitchDeg));

    assert.equal(orange.pivotMode, 'front');
    maxOrangeStoppie = Math.max(maxOrangeStoppie, orange.pitchDeg);
    maxBrakeGlow = Math.max(maxBrakeGlow, orange.brakeGlow);

    assert.equal(purple.pivotMode, 'rear');
    assert.ok(purple.sparkIntensity > 0.7);
    purpleMinPitch = Math.min(purpleMinPitch, purple.pitchDeg);
    purpleMaxPitch = Math.max(purpleMaxPitch, purple.pitchDeg);

    assert.equal(emerald.pivotMode, 'rear');
    minEmeraldHop = Math.min(minEmeraldHop, emerald.yOffset);
    emeraldLowWheelieAbs = Math.max(emeraldLowWheelieAbs, Math.abs(emerald.pitchDeg));
  }

  assert.ok(maxCyanWheelieAbs >= 25.5 && maxCyanWheelieAbs <= 26.1);
  assert.ok(maxOrangeStoppie >= 23.5 && maxOrangeStoppie <= 24.1);
  assert.ok(maxBrakeGlow >= 0.9);
  assert.ok(purpleMinPitch <= -20.5 && purpleMaxPitch >= -23.5);
  assert.ok(minEmeraldHop <= -5.5);
  assert.ok(emeraldLowWheelieAbs >= 11.5 && emeraldLowWheelieAbs <= 12.1);
});

test('bikes wrap seamlessly from right edge back to left edge without stalling', () => {
  const width = 600;
  const height = 200;
  let sawLeftExit = false;
  let sawRightExit = false;

  for (let step = 0; step <= 200; step++) {
    const [cyan] = computeNeonBikePoses(width, height, step * 0.08);
    if (cyan.x < 0) sawLeftExit = true;
    if (cyan.x > width) sawRightExit = true;
  }

  assert.equal(sawLeftExit, true);
  assert.equal(sawRightExit, true);
});
