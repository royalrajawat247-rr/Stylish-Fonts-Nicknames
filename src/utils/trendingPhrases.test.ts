import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { TRENDING_PHRASE_PRESETS, applyTrendingPhrase } from './trendingPhrases.ts';
import { generateStyledFonts } from './unicodeFonts.ts';

describe('trendingPhrases', () => {
  it('provides required quick-selection preset chips Gamer, Instagram, Cyberpunk, and VIP first', () => {
    const labels = TRENDING_PHRASE_PRESETS.map((p) => p.label.en);
    assert.deepEqual(labels.slice(0, 4), ['Gamer', 'Instagram', 'Cyberpunk', 'VIP']);
  });

  it('provides non-empty bilingual labels and valid sample text that generates all 67 Unicode styles', () => {
    for (const preset of TRENDING_PHRASE_PRESETS) {
      assert.ok(preset.label.en.trim().length > 0);
      assert.ok(preset.label.hi.trim().length > 0);
      assert.ok(preset.icon.trim().length > 0);
      const inserted = applyTrendingPhrase(preset.sampleText);
      assert.ok(inserted.length > 0);
      const styles = generateStyledFonts(inserted, 'all');
      assert.equal(styles.length, 67);
    }
  });
});
