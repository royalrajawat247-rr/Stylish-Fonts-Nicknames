import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  GAMER_DECORATOR_PRESETS,
  wrapWithGamerDecorator,
  wrapWithTrendingWings,
} from './gamerDecorator';

describe('gamerDecorator utils', () => {
  it('has valid presets list including wings ꧁༺ ༻꧂', () => {
    assert.ok(GAMER_DECORATOR_PRESETS.length >= 8);
    const wings = GAMER_DECORATOR_PRESETS.find((p) => p.id === 'wings');
    assert.ok(wings);
    assert.strictEqual(wings.badge, '꧁༺ ༻꧂');
    assert.strictEqual(wings.left, '꧁༺ ');
    assert.strictEqual(wings.right, ' ༻꧂');
  });

  it('wraps simple nickname with trending wings', () => {
    const wrapped = wrapWithTrendingWings('Shadow');
    assert.strictEqual(wrapped, '꧁༺ Shadow ༻꧂');
  });

  it('avoids double wrapping when already wrapped with same wings', () => {
    const first = wrapWithTrendingWings('Shadow');
    const second = wrapWithTrendingWings(first);
    assert.strictEqual(second, '꧁༺ Shadow ༻꧂');
  });

  it('wraps with crown decorator', () => {
    const king = GAMER_DECORATOR_PRESETS.find((p) => p.id === 'king')!;
    const wrapped = wrapWithGamerDecorator('GODFATHER', king.left, king.right);
    assert.strictEqual(wrapped, '亗 GODFATHER 亗');
  });

  it('handles empty input gracefully', () => {
    const wrapped = wrapWithTrendingWings('');
    assert.strictEqual(wrapped, '꧁༺ ༻꧂');
  });

  it('handles whitespace input gracefully', () => {
    const wrapped = wrapWithTrendingWings('   Arjun   ');
    assert.strictEqual(wrapped, '꧁༺ Arjun ༻꧂');
  });
});
