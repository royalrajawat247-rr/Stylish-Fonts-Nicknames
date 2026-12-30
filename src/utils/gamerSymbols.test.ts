import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appendGamerSymbol,
  ELITE_GAMER_SYMBOLS,
  filterGamerSymbols,
  GAMER_SYMBOL_CATEGORIES,
  removeLastGrapheme,
} from './gamerSymbols';

test('ELITE_GAMER_SYMBOLS puts ★, ꧁, ༺, and ⚡ immediately available in the palette', () => {
  const all = filterGamerSymbols('all').map((item) => item.symbol);
  for (const required of ['★', '꧁', '༺', '⚡']) {
    assert.ok(all.includes(required), `Expected symbol ${required} to be included`);
  }
  assert.ok(GAMER_SYMBOL_CATEGORIES.length >= 4);
  assert.ok(ELITE_GAMER_SYMBOLS.length >= 20);
});

test('filterGamerSymbols filters cleanly by category without losing items', () => {
  const wings = filterGamerSymbols('wings');
  assert.ok(wings.some((item) => item.symbol === '꧁'));
  assert.ok(wings.some((item) => item.symbol === '༺'));
  assert.ok(wings.every((item) => item.category === 'wings'));

  const crowns = filterGamerSymbols('crowns');
  assert.ok(crowns.some((item) => item.symbol === '★'));

  const combat = filterGamerSymbols('combat');
  assert.ok(combat.some((item) => item.symbol === '⚡'));
});

test('appendGamerSymbol appends symbols cleanly onto existing and empty names', () => {
  assert.equal(appendGamerSymbol('Shadow', '★'), 'Shadow★');
  assert.equal(appendGamerSymbol('꧁༺Shadow', '⚡'), '꧁༺Shadow⚡');
  assert.equal(appendGamerSymbol('', '꧁'), '꧁');
});

test('removeLastGrapheme removes astral Unicode symbols and ZWJ emoji without broken surrogates', () => {
  assert.equal(removeLastGrapheme('Shadow꧁'), 'Shadow');
  assert.equal(removeLastGrapheme('Shadow༺'), 'Shadow');
  assert.equal(removeLastGrapheme('Shadow⚡'), 'Shadow');
  assert.equal(removeLastGrapheme('Shadow⚔️'), 'Shadow');
  assert.equal(removeLastGrapheme(''), '');
});
