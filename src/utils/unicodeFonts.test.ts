import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateStyledFonts,
  TOTAL_FONT_STYLE_COUNT,
  toSpongeCase,
  toUpsideDown,
  toZalgoGlitch,
} from './unicodeFonts';

test('provides at least 65 distinct real Unicode font styles', () => {
  assert.ok(TOTAL_FONT_STYLE_COUNT >= 65, `Expected >= 65 styles, got ${TOTAL_FONT_STYLE_COUNT}`);
  const results = generateStyledFonts('Hello World 2026', 'all');
  assert.equal(results.length, TOTAL_FONT_STYLE_COUNT);

  const uniqueOutputs = new Set(results.map((r) => r.output));
  assert.ok(uniqueOutputs.size >= 65, `Expected >= 65 unique outputs, got ${uniqueOutputs.size}`);
});

test('transforms standard ASCII letters and digits accurately without broken surrogates', () => {
  const results = generateStyledFonts('Abc 123', 'all');
  const byId = new Map(results.map((r) => [r.id, r]));

  assert.equal(byId.get('bold-serif')?.output, '𝐀𝐛𝐜 𝟏𝟐𝟑');
  assert.equal(byId.get('double-struck')?.output, '𝔸𝕓𝕔 𝟙𝟚𝟛');
  assert.equal(byId.get('bubble-circled')?.output, 'Ⓐⓑⓒ ①②③');
  assert.equal(byId.get('small-caps')?.output, 'Aʙᴄ 123');
  assert.equal(byId.get('subscript-mini')?.output, 'ₐbc ₁₂₃');
});

test('handles Unicode script/fraktur/italic BMP exception characters cleanly', () => {
  const results = generateStyledFonts('BEFHILMRChZ', 'all');
  const byId = new Map(results.map((r) => [r.id, r]));
  assert.equal(byId.get('italic-script')?.output, 'ℬℰℱℋℐℒℳℛ𝒞𝒽𝒵');
  assert.equal(byId.get('gothic-fraktur')?.output, '𝔅𝔈𝔉ℌℑ𝔏𝔐ℜℭ𝔥ℨ');
});

test('sponge case alternates letter casing cleanly', () => {
  assert.equal(toSpongeCase('Stylish Text'), 'sTyLiSh TeXt');
});

test('upside-down flips and reverses characters accurately', () => {
  assert.equal(toUpsideDown('hello!'), '¡ollǝɥ');
});

test('zalgo glitch adds combining marks without dropping base characters', () => {
  const out = toZalgoGlitch('King', 'mild');
  assert.ok(out.includes('K') && out.includes('i') && out.includes('n') && out.includes('g'));
  assert.ok(out.length > 4);
});

test('falls back cleanly to Stylish Text when input is whitespace', () => {
  const results = generateStyledFonts('   ', 'serif-sans');
  assert.ok(results.length > 0);
  assert.ok(results[0].output.length > 0);
});

test('font search filters styles accurately by name, category, or alias', () => {
  const allStyles = generateStyledFonts('Shadow', 'all');

  const filterByQuery = (q: string) => {
    const query = q.trim().toLowerCase();
    return allStyles.filter((s) => {
      const matchName = s.name.toLowerCase().includes(query);
      const matchCategory = s.category.toLowerCase().includes(query);
      const matchId = s.id.toLowerCase().includes(query);
      const isScript =
        (query === 'script' || query === 'cursive') &&
        (s.category === 'script-gothic' ||
          s.name.toLowerCase().includes('script') ||
          s.name.toLowerCase().includes('cursive'));
      const isGothic =
        (query === 'gothic' || query === 'fraktur') &&
        (s.category === 'script-gothic' ||
          s.name.toLowerCase().includes('gothic') ||
          s.name.toLowerCase().includes('fraktur'));
      const isBubble =
        query === 'bubble' &&
        (s.category === 'boxed-bubble' || s.name.toLowerCase().includes('bubble'));
      return matchName || matchCategory || matchId || isScript || isGothic || isBubble;
    });
  };

  const boldMatches = filterByQuery('bold');
  assert.ok(boldMatches.length >= 4, `Expected >= 4 bold styles, got ${boldMatches.length}`);

  const gothicMatches = filterByQuery('gothic');
  assert.ok(gothicMatches.length >= 2, `Expected >= 2 gothic styles, got ${gothicMatches.length}`);

  const scriptMatches = filterByQuery('script');
  assert.ok(scriptMatches.length >= 2, `Expected >= 2 script styles, got ${scriptMatches.length}`);

  const bubbleMatches = filterByQuery('bubble');
  assert.ok(bubbleMatches.length >= 2, `Expected >= 2 bubble styles, got ${bubbleMatches.length}`);
});
