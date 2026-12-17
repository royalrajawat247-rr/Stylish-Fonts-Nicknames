import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAILLE_BLANK,
  decodeBinary,
  decodeMorse,
  encodeBinary,
  encodeMorse,
  formatInstagramInvisibleBreaks,
  generateClanHandles,
  generateZalgoText,
  repeatStyledText,
} from './offlineTools';

test('replaces blank lines with invisible Unicode Braille blank U+2800 for Instagram', () => {
  const input = 'Line One\n\nLine Two\n   \nLine Three';
  const output = formatInstagramInvisibleBreaks(input);
  assert.equal(
    output,
    `Line One\n${BRAILLE_BLANK}\nLine Two\n${BRAILLE_BLANK}\nLine Three`
  );
});

test('repeats styled text 1 to 500x with clamping and separators', () => {
  assert.equal(repeatStyledText('★', 3, 'space'), '★ ★ ★');
  assert.equal(repeatStyledText('Hi', 2, 'newline'), 'Hi\nHi');
  assert.equal(repeatStyledText('A', 4, 'none'), 'AAAA');
  assert.equal(repeatStyledText('X', 999, 'none').length, 500);
  assert.equal(repeatStyledText('X', 0, 'none'), 'X');
});

test('generates Zalgo cyber glitch text scaled deterministically by intensity 1-10', () => {
  const low = generateZalgoText('AB', 1);
  const high = generateZalgoText('AB', 10);
  assert.ok(low.length > 2);
  assert.ok(high.length > low.length);
  assert.equal(generateZalgoText('AB', 5), generateZalgoText('AB', 5));
});

test('encodes and decodes Morse code in 2-way roundtrip', () => {
  const morse = encodeMorse('RR TECH 99');
  assert.equal(morse, '.-. .-. / - . -.-. .... / ----. ----.');
  assert.equal(decodeMorse(morse), 'RR TECH 99');
});

test('encodes and decodes 8-bit binary in 2-way roundtrip', () => {
  const bin = encodeBinary('RR');
  assert.equal(bin, '01010010 01010010');
  assert.equal(decodeBinary(bin), 'RR');
});

test('generates 12 gaming clan handles with YT, OP, FF, X, 999, LIVE tags', () => {
  const handles = generateClanHandles('Arjun');
  assert.equal(handles.length, 12);
  const joined = handles.map((h) => h.handle).join(' ');
  for (const tag of ['YT', 'OP', 'FF', 'X', '999', 'LIVE']) {
    assert.ok(joined.includes(tag), `Expected tag ${tag} in handles`);
  }
});
