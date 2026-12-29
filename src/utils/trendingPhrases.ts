import type { BilingualText } from '../types';

export interface TrendingPhrasePreset {
  id: string;
  label: BilingualText;
  sampleText: string;
  icon: string;
}

export const TRENDING_PHRASE_PRESETS: readonly TrendingPhrasePreset[] = [
  {
    id: 'gamer',
    label: { en: 'Gamer', hi: 'गेमर' },
    sampleText: '꧁ PRO GAMER ⚡ ꧂',
    icon: '🎮',
  },
  {
    id: 'instagram',
    label: { en: 'Instagram', hi: 'इंस्टाग्राम' },
    sampleText: '✨ Instagram Bio 👑',
    icon: '👑',
  },
  {
    id: 'cyberpunk',
    label: { en: 'Cyberpunk', hi: 'साइबरपंक' },
    sampleText: '◈ Cyberpunk ⚡',
    icon: '⚡',
  },
  {
    id: 'vip',
    label: { en: 'VIP', hi: 'VIP' },
    sampleText: '♛ VIP ROYAL ♛',
    icon: '♛',
  },
  {
    id: 'status',
    label: { en: 'Status', hi: 'स्टेटस' },
    sampleText: 'Status ✨',
    icon: '✨',
  },
  {
    id: 'attitude',
    label: { en: 'Attitude', hi: 'एटीट्यूड' },
    sampleText: 'Attitude 🔥',
    icon: '🔥',
  },
  {
    id: 'royal-king',
    label: { en: 'Royal King', hi: 'रॉयल किंग' },
    sampleText: 'Royal King ♛',
    icon: '🏆',
  },
];

export function applyTrendingPhrase(sampleText: string): string {
  return sampleText.trim();
}
