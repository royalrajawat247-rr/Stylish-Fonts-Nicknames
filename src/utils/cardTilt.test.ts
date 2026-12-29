import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCardTilt,
  DEFAULT_CARD_MAX_TILT_DEG,
  DEFAULT_TILE_MAX_TILT_DEG,
} from './cardTilt';

describe('cardTilt', () => {
  it('returns zero tilt at card center', () => {
    const res = computeCardTilt(200, 100, 100, 50, DEFAULT_TILE_MAX_TILT_DEG);
    assert.deepEqual(res, { rotateX: 0, rotateY: 0 });
  });

  it('tilts toward top-left and bottom-right corners within maxTiltDeg', () => {
    const topLeft = computeCardTilt(200, 100, 0, 0, DEFAULT_TILE_MAX_TILT_DEG);
    assert.equal(topLeft.rotateX, DEFAULT_TILE_MAX_TILT_DEG);
    assert.equal(topLeft.rotateY, -DEFAULT_TILE_MAX_TILT_DEG);

    const bottomRight = computeCardTilt(200, 100, 200, 100, DEFAULT_CARD_MAX_TILT_DEG);
    assert.equal(bottomRight.rotateX, -DEFAULT_CARD_MAX_TILT_DEG);
    assert.equal(bottomRight.rotateY, DEFAULT_CARD_MAX_TILT_DEG);
  });

  it('clamps out-of-bounds pointer coordinates cleanly', () => {
    const res = computeCardTilt(200, 100, 999, -500, 2.5);
    assert.deepEqual(res, { rotateX: 2.5, rotateY: 2.5 });
  });

  it('handles zero or invalid card dimensions safely', () => {
    assert.deepEqual(computeCardTilt(0, 100, 10, 10), { rotateX: 0, rotateY: 0 });
    assert.deepEqual(computeCardTilt(Number.NaN, 50, 0, 0), { rotateX: 0, rotateY: 0 });
  });
});
