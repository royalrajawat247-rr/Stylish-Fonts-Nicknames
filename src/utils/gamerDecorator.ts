export interface GamerDecoratorPreset {
  id: string;
  name: { en: string; hi: string };
  left: string;
  right: string;
  badge: string;
}

export const GAMER_DECORATOR_PRESETS: GamerDecoratorPreset[] = [
  {
    id: 'wings',
    name: { en: 'Wings', hi: 'विंग्स' },
    left: '꧁༺ ',
    right: ' ༻꧂',
    badge: '꧁༺ ༻꧂',
  },
  {
    id: 'stars',
    name: { en: 'Shooting Star', hi: 'स्टार्स' },
    left: '★彡 ',
    right: ' 彡★',
    badge: '★彡 彡★',
  },
  {
    id: 'king',
    name: { en: 'King Crown', hi: 'क्राउन' },
    left: '亗 ',
    right: ' 亗',
    badge: '亗 亗',
  },
  {
    id: 'khanda',
    name: { en: 'Warrior Khanda', hi: 'योद्धा' },
    left: '☬ ',
    right: ' ☬',
    badge: '☬ ☬',
  },
  {
    id: 'swords',
    name: { en: 'Cross Swords', hi: 'तलवारें' },
    left: '⚔️ ',
    right: ' ⚔️',
    badge: '⚔️ ⚔️',
  },
  {
    id: 'queen',
    name: { en: 'Queen Crown', hi: 'क्वीन' },
    left: '♛ ',
    right: ' ♛',
    badge: '♛ ♛',
  },
  {
    id: 'thunder',
    name: { en: 'Thunder Bolt', hi: 'थंडर' },
    left: '⚡ ',
    right: ' ⚡',
    badge: '⚡ ⚡',
  },
  {
    id: 'fire',
    name: { en: 'Blaze Flame', hi: 'फायर' },
    left: '🔥 ',
    right: ' 🔥',
    badge: '🔥 🔥',
  },
  {
    id: 'vip',
    name: { en: 'VIP Legion', hi: 'वीआईपी' },
    left: '『V1P』 ',
    right: ' ♨',
    badge: '『V1P』 ♨',
  },
  {
    id: 'ind',
    name: { en: 'IND Official', hi: 'आईएनडी' },
    left: 'IND・',
    right: '亗',
    badge: 'IND・亗',
  },
];

/**
 * Wraps text with decorator symbols, stripping existing outer decorator
 * whitespace and preventing duplicate adjacent wrapping.
 */
export function wrapWithGamerDecorator(
  text: string,
  left: string,
  right: string
): string {
  const trimmed = text.trim();
  if (!trimmed) {
    return `${left.trim()}${right.trim() ? ' ' + right.trim() : ''}`.trim();
  }

  // Prevent double wrapping if already wrapped with exact same decorators
  const cleanLeft = left.trim();
  const cleanRight = right.trim();
  if (
    cleanLeft &&
    cleanRight &&
    trimmed.startsWith(cleanLeft) &&
    trimmed.endsWith(cleanRight)
  ) {
    return trimmed;
  }

  return `${left}${trimmed}${right}`;
}

/**
 * Quick wrap with default trending gamer flourish (꧁༺ ༻꧂)
 */
export function wrapWithTrendingWings(text: string): string {
  return wrapWithGamerDecorator(text, '꧁༺ ', ' ༻꧂');
}
