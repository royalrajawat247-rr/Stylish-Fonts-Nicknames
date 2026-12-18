import type { BilingualText } from '../types';

export interface TrendingPhrasePreset {
  id: string;
  label: BilingualText;
  sampleText: string;
}

export const TRENDING_PHRASE_PRESETS: readonly TrendingPhrasePreset[] = [
  {
    id: 'gamer-tag',
    label: { en: 'Gamer Tag', hi: 'गेमर टैग' },
    sampleText: 'PRO GAMER ⚡',
  },
  {
    id: 'vip-bio',
    label: { en: 'VIP Bio', hi: 'VIP बायो' },
    sampleText: '♛ VIP BIO ♛',
  },
  {
    id: 'instagram-crown',
    label: { en: 'Instagram 👑', hi: 'इंस्टाग्राम 👑' },
    sampleText: 'Instagram 👑',
  },
  {
    id: 'cyberpunk',
    label: { en: 'Cyberpunk ⚡', hi: 'साइबरपंक ⚡' },
    sampleText: 'Cyberpunk ⚡',
  },
  {
    id: 'status-sparkle',
    label: { en: 'Status ✨', hi: 'स्टेटस ✨' },
    sampleText: 'Status ✨',
  },
  {
    id: 'attitude-fire',
    label: { en: 'Attitude 🔥', hi: 'एटीट्यूड 🔥' },
    sampleText: 'Attitude 🔥',
  },
  {
    id: 'royal-king',
    label: { en: 'Royal King ♛', hi: 'रॉयल किंग ♛' },
    sampleText: 'Royal King ♛',
  },
];

export function applyTrendingPhrase(sampleText: string): string {
  return sampleText.trim();
}
