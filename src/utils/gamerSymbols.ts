import type { BilingualText } from '../types';

export type GamerSymbolCategory = 'all' | 'wings' | 'crowns' | 'combat' | 'dividers';

export interface GamerSymbolCategoryDef {
  id: GamerSymbolCategory;
  label: BilingualText;
}

export interface GamerSymbolItem {
  id: string;
  symbol: string;
  label: BilingualText;
  category: Exclude<GamerSymbolCategory, 'all'>;
}

export const GAMER_SYMBOL_CATEGORIES: GamerSymbolCategoryDef[] = [
  { id: 'all', label: { en: 'All', hi: 'सभी' } },
  { id: 'wings', label: { en: 'Wings & Frames', hi: 'विंग्स व फ्रेम' } },
  { id: 'crowns', label: { en: 'Royals & Stars', hi: 'रॉयल व स्टार्स' } },
  { id: 'combat', label: { en: 'Combat & Spark', hi: 'कॉम्बैट व स्पार्क' } },
  { id: 'dividers', label: { en: 'Clan Dividers', hi: 'क्लैन डिवाइडर' } },
];

export const ELITE_GAMER_SYMBOLS: GamerSymbolItem[] = [
  // Featured elite symbols requested up front: ★, ꧁, ༺, ⚡
  { id: 'star-solid', symbol: '★', label: { en: 'Solid Star', hi: 'सॉलिड स्टार' }, category: 'crowns' },
  { id: 'wing-open', symbol: '꧁', label: { en: 'Wing Open', hi: 'विंग ओपन' }, category: 'wings' },
  { id: 'flourish-open', symbol: '༺', label: { en: 'Flourish Open', hi: 'फ्लोरिश ओपन' }, category: 'wings' },
  { id: 'flourish-close', symbol: '༻', label: { en: 'Flourish Close', hi: 'फ्लोरिश क्लोज़' }, category: 'wings' },
  { id: 'wing-close', symbol: '꧂', label: { en: 'Wing Close', hi: 'विंग क्लोज़' }, category: 'wings' },
  { id: 'lightning', symbol: '⚡', label: { en: 'Lightning Bolt', hi: 'बिजली बोल्ट' }, category: 'combat' },
  { id: 'crown-king', symbol: '亗', label: { en: 'King Crown', hi: 'किंग क्राउन' }, category: 'crowns' },
  { id: 'crown-queen', symbol: '♛', label: { en: 'Royal Crown', hi: 'रॉयल क्राउन' }, category: 'crowns' },
  { id: 'crown-white', symbol: '♔', label: { en: 'Classic Crown', hi: 'क्लासिक क्राउन' }, category: 'crowns' },
  { id: 'swords', symbol: '⚔️', label: { en: 'Cross Swords', hi: 'क्रॉस तलवार' }, category: 'combat' },
  { id: 'fire', symbol: '🔥', label: { en: 'Blaze Fire', hi: 'ब्लेज़ फायर' }, category: 'combat' },
  { id: 'khanda', symbol: '☬', label: { en: 'Warrior Emblem', hi: 'योद्धा प्रतीक' }, category: 'combat' },
  { id: 'cross-ornate', symbol: '༒', label: { en: 'Mythic Crest', hi: 'मिथिक क्रेस्ट' }, category: 'combat' },
  { id: 'skull', symbol: '☠', label: { en: 'Danger Skull', hi: 'स्कल चिह्न' }, category: 'combat' },
  { id: 'spark-four', symbol: '✦', label: { en: 'Neon Spark', hi: 'नियॉन स्पार्क' }, category: 'crowns' },
  { id: 'diamond-ornate', symbol: '❖', label: { en: 'Royal Diamond', hi: 'रॉयल डायमंड' }, category: 'crowns' },
  { id: 'tsu-smile', symbol: 'ツ', label: { en: 'Gamer Smile', hi: 'गेमर स्माइल' }, category: 'dividers' },
  { id: 'san-streak', symbol: '彡', label: { en: 'Speed Streak', hi: 'स्पीड स्ट्रीक' }, category: 'dividers' },
  { id: 'me-slash', symbol: 'メ', label: { en: 'Clan Slash', hi: 'क्लैन स्लैश' }, category: 'dividers' },
  { id: 'ya-divider', symbol: '么', label: { en: 'Clan Divider', hi: 'क्लैन डिवाइडर' }, category: 'dividers' },
  { id: 'dot-divider', symbol: '・', label: { en: 'Middle Dot', hi: 'मिडिल डॉट' }, category: 'dividers' },
  { id: 'cross-x', symbol: '×', label: { en: 'Cross Multiplier', hi: 'क्रॉस ×' }, category: 'dividers' },
  { id: 'bracket-open', symbol: '『', label: { en: 'Corner Bracket Open', hi: 'ब्रैकेट ओपन' }, category: 'wings' },
  { id: 'bracket-close', symbol: '』', label: { en: 'Corner Bracket Close', hi: 'ब्रैकेट क्लोज़' }, category: 'wings' },
  { id: 'lenticular-open', symbol: '【', label: { en: 'Heavy Bracket Open', hi: 'हेवी ब्रैकेट ओपन' }, category: 'wings' },
  { id: 'lenticular-close', symbol: '】', label: { en: 'Heavy Bracket Close', hi: 'हेवी ब्रैकेट क्लोज़' }, category: 'wings' },
  { id: 'star-open', symbol: '☆', label: { en: 'Outline Star', hi: 'आउटलाइन स्टार' }, category: 'crowns' },
  { id: 'shield', symbol: '🛡️', label: { en: 'Armor Shield', hi: 'आर्मर शील्ड' }, category: 'combat' },
];

export function filterGamerSymbols(category: GamerSymbolCategory): GamerSymbolItem[] {
  if (category === 'all') {
    return ELITE_GAMER_SYMBOLS;
  }
  return ELITE_GAMER_SYMBOLS.filter((item) => item.category === category);
}

export function appendGamerSymbol(currentText: string, symbol: string): string {
  return `${currentText}${symbol}`;
}

export function removeLastGrapheme(currentText: string): string {
  if (!currentText) return '';

  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterCtor = (
      Intl as unknown as {
        Segmenter: new (
          locales?: string | string[],
          options?: { granularity: 'grapheme' }
        ) => { segment: (input: string) => Iterable<{ segment: string }> };
      }
    ).Segmenter;
    const segments = Array.from(new SegmenterCtor(undefined, { granularity: 'grapheme' }).segment(currentText));
    if (segments.length <= 1) return '';
    return segments
      .slice(0, -1)
      .map((s) => s.segment)
      .join('');
  }

  const codePoints = Array.from(currentText);
  return codePoints.slice(0, -1).join('');
}
