import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BADGE_THEMES,
  computeBadgeFontSize,
  getBadgeDimensions,
  sanitizeBadgeFilename,
  segmentGraphemes,
  wrapTextForWidth,
} from './pngBadgeExporter';

test('getBadgeDimensions returns wide 1200x630 and square 1080x1080 geometries', () => {
  const wide = getBadgeDimensions('wide');
  assert.equal(wide.width, 1200);
  assert.equal(wide.height, 630);

  const square = getBadgeDimensions('square');
  assert.equal(square.width, 1080);
  assert.equal(square.height, 1080);
});

test('segmentGraphemes preserves surrogate pairs and emojis intact', () => {
  const segments = segmentGraphemes('𝕾𝖙𝖞👑');
  assert.deepEqual(segments, ['𝕾', '𝖙', '𝖞', '👑']);
});

test('sanitizeBadgeFilename creates clean downloadable .png filenames', () => {
  assert.equal(
    sanitizeBadgeFilename([{ id: 'bold-serif', label: 'Bold Serif', output: '𝐒𝐭𝐲𝐥𝐞' }]),
    'bold-serif-badge.png'
  );
  assert.equal(
    sanitizeBadgeFilename([
      { id: 'bold-serif', label: 'Bold Serif', output: '𝐒𝐭𝐲𝐥𝐞' },
      { id: 'gothic', label: 'Gothic Fraktur', output: '𝔖𝔱𝔶𝔩𝔢' },
    ]),
    'bold-serif-2-styles-badge.png'
  );
});

test('computeBadgeFontSize scales down cleanly when multiple outputs or long text are selected', () => {
  const singleShort = computeBadgeFontSize(1, 8, 'wide');
  const singleLong = computeBadgeFontSize(1, 35, 'wide');
  const multiThree = computeBadgeFontSize(3, 14, 'wide');

  assert.ok(singleShort > singleLong);
  assert.ok(singleShort > multiThree);
});

test('wrapTextForWidth wraps long strings without exceeding max width', () => {
  const measure = (s: string) => s.length * 10;
  const lines = wrapTextForWidth('Bold Stylish Text Generator', 120, measure);
  assert.ok(lines.length >= 2);
  for (const line of lines) {
    assert.ok(measure(line) <= 120);
  }
});

test('BADGE_THEMES defines all 4 curated visual themes', () => {
  assert.deepEqual(Object.keys(BADGE_THEMES), [
    'amoled-neon',
    'royal-gold',
    'cyber-cyan',
    'clean-light',
  ]);
});
