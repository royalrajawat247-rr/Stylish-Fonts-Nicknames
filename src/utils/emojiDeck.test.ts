import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  EMOJI_CATEGORIES,
  getEmojisByCategory,
  isValidEmojiCategory,
  type EmojiCategory,
} from './emojiDeck';

describe('emojiDeck', () => {
  it('provides all 5 required categorized tabs: Faces, Symbols, Animals, Flags, Kaomoji', () => {
    const ids = EMOJI_CATEGORIES.map((c) => c.id);
    assert.deepEqual(ids, ['faces', 'symbols', 'animals', 'flags', 'kaomoji']);
  });

  it('includes bilingual EN and Hindi labels and non-empty item lists for every category', () => {
    for (const cat of EMOJI_CATEGORIES) {
      assert.ok(cat.label.en.length > 0, `English label missing for ${cat.id}`);
      assert.ok(cat.label.hi.length > 0, `Hindi label missing for ${cat.id}`);
      assert.ok(cat.items.length >= 15, `Too few items in category ${cat.id}`);
      assert.ok(cat.icon.length > 0, `Icon missing for ${cat.id}`);
    }
  });

  it('correctly retrieves emoji items by category ID', () => {
    const faces = getEmojisByCategory('faces');
    assert.ok(faces.includes('👑'));
    assert.ok(faces.includes('😎'));

    const symbols = getEmojisByCategory('symbols');
    assert.ok(symbols.includes('⚡'));
    assert.ok(symbols.includes('꧁'));
    assert.ok(symbols.includes('⚔'));

    const animals = getEmojisByCategory('animals');
    assert.ok(animals.includes('🐉'));
    assert.ok(animals.includes('🦁'));

    const flags = getEmojisByCategory('flags');
    assert.ok(flags.includes('🇮🇳'));
    assert.ok(flags.includes('🇺🇸'));

    const kaomoji = getEmojisByCategory('kaomoji');
    assert.ok(kaomoji.includes('¯\\_(ツ)_/¯'));
    assert.ok(kaomoji.includes('ʕ•ᴥ•ʔ'));
  });

  it('validates category strings properly', () => {
    assert.equal(isValidEmojiCategory('faces'), true);
    assert.equal(isValidEmojiCategory('symbols'), true);
    assert.equal(isValidEmojiCategory('animals'), true);
    assert.equal(isValidEmojiCategory('flags'), true);
    assert.equal(isValidEmojiCategory('kaomoji'), true);
    assert.equal(isValidEmojiCategory('unknown'), false);
  });
});
