import type { BilingualText } from '../types';

export type EmojiCategory = 'faces' | 'symbols' | 'animals' | 'flags';

export interface EmojiDeckCategory {
  id: EmojiCategory;
  label: BilingualText;
  icon: string;
  items: readonly string[];
}

export const EMOJI_CATEGORIES: readonly EmojiDeckCategory[] = [
  {
    id: 'faces',
    label: { en: 'Faces', hi: 'चेहरे' },
    icon: '😎',
    items: [
      '👑',
      '😎',
      '😈',
      '💀',
      '🤡',
      '🥺',
      '😇',
      '🤠',
      '🤖',
      '👽',
      '👻',
      '😻',
      '🤑',
      '🥶',
      '🥵',
      '🤫',
      '🤐',
      '😴',
      '🤩',
      '🥳',
      '🤯',
      '🧐',
      '😤',
      '🖤',
    ],
  },
  {
    id: 'symbols',
    label: { en: 'Symbols', hi: 'प्रतीक' },
    icon: '✨',
    items: [
      '⚡',
      '✨',
      '꧁',
      '꧂',
      '⚔',
      '💎',
      '🔥',
      '🎧',
      '🚀',
      '🔮',
      '💫',
      '🌟',
      '❤️',
      '♛',
      '♔',
      '★',
      '亗',
      '☬',
      '༒',
      '☠',
      '✞',
      '✦',
      '❄',
      '🌸',
      '🎯',
      '💣',
      '🗡️',
      '🛡️',
      '✿',
      '𖣘',
      '࿐',
      '༆',
    ],
  },
  {
    id: 'animals',
    label: { en: 'Animals', hi: 'जानवर' },
    icon: '🐉',
    items: [
      '🐉',
      '🦇',
      '🦅',
      '🦁',
      '🐯',
      '🐺',
      '🐍',
      '🦊',
      '🐻',
      '🐼',
      '🦋',
      '🦂',
      '🕷️',
      '🦈',
      '🦍',
      '🦄',
      '🦖',
      '🐆',
      '🐙',
      '🐲',
      '🕊️',
      '🦚',
      '🐝',
    ],
  },
  {
    id: 'flags',
    label: { en: 'Flags', hi: 'झंडे' },
    icon: '🇮🇳',
    items: [
      '🇮🇳',
      '🇺🇸',
      '🇧🇷',
      '🇯🇵',
      '🇬🇧',
      '🇩🇪',
      '🇨🇦',
      '🇦🇺',
      '🇫🇷',
      '🇰🇷',
      '🇷🇺',
      '🇹🇷',
      '🇦🇪',
      '🇸🇦',
      '🇳🇵',
      '🇧🇩',
      '🇵🇰',
      '🇮🇩',
      '🏴‍☠️',
      '🏁',
      '🚩',
      '🏳️‍🌈',
      '🏆',
      '🎖️',
    ],
  },
];

export function getEmojisByCategory(categoryId: EmojiCategory): readonly string[] {
  const found = EMOJI_CATEGORIES.find((cat) => cat.id === categoryId);
  return found ? found.items : EMOJI_CATEGORIES[0].items;
}

export function isValidEmojiCategory(cat: string): cat is EmojiCategory {
  return EMOJI_CATEGORIES.some((c) => c.id === cat);
}
