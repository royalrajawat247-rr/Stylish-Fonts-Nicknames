import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTextMetrics,
  countGraphemes,
  INSTAGRAM_BIO_CHAR_LIMIT,
} from './textMetrics';

test('computeTextMetrics counts characters and words accurately for empty and multi-word strings', () => {
  assert.deepEqual(computeTextMetrics(''), {
    chars: 0,
    words: 0,
    remaining: INSTAGRAM_BIO_CHAR_LIMIT,
    isNearLimit: false,
    isOverLimit: false,
  });

  assert.deepEqual(computeTextMetrics('Stylish Text'), {
    chars: 12,
    words: 2,
    remaining: 138,
    isNearLimit: false,
    isOverLimit: false,
  });
});

test('countGraphemes treats surrogate emojis and gamer wings as single characters', () => {
  assert.equal(countGraphemes('꧁Shadow⚡꧂'), 9);
  assert.equal(countGraphemes('   hello   world  '), 18);
  assert.equal(computeTextMetrics('   hello   world  ').words, 2);
});

test('flags near-limit (120..150) and over-limit (>150) Instagram bio warnings accurately', () => {
  const near = computeTextMetrics('a'.repeat(135));
  assert.equal(near.chars, 135);
  assert.equal(near.remaining, 15);
  assert.equal(near.isNearLimit, true);
  assert.equal(near.isOverLimit, false);

  const exact = computeTextMetrics('a'.repeat(150));
  assert.equal(exact.remaining, 0);
  assert.equal(exact.isNearLimit, true);
  assert.equal(exact.isOverLimit, false);

  const over = computeTextMetrics('a'.repeat(162));
  assert.equal(over.chars, 162);
  assert.equal(over.remaining, -12);
  assert.equal(over.isNearLimit, false);
  assert.equal(over.isOverLimit, true);
});
