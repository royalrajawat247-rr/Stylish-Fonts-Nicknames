export type Language = 'en' | 'hi';

export type MainTab = 'fonts' | 'nicknames' | 'tools' | 'suite';

export type ThemeSceneId =
  | 'amoled-orbs-brahmand'
  | 'amoled-emerald-leaves'
  | 'amoled-galaxy-prism'
  | 'amoled-crystal-aurora';

export type FontCategory =
  | 'all'
  | 'serif-sans'
  | 'script-gothic'
  | 'boxed-bubble'
  | 'aesthetic-fx'
  | 'aesthetic'
  | 'gothic'
  | 'cursive'
  | 'symbols';

export type NicknameCategory = 'all' | 'royal' | 'fire' | 'minimal' | 'cute';

export type AudioClickProfile = 'off' | 'glass' | 'mechanical';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface FontStyleItem {
  id: string;
  name: string;
  category: Exclude<FontCategory, 'all'>;
  output: string;
}

export interface NicknameResultItem {
  id: string;
  templateName: string;
  category: Exclude<NicknameCategory, 'all'>;
  output: string;
}

export interface SavedFavoriteItem {
  id: string;
  kind: 'font' | 'nickname';
  label: string;
  text: string;
  createdAt: number;
}

export type BadgeThemeId = 'amoled-neon' | 'royal-gold' | 'cyber-cyan' | 'clean-light';

export type BadgeAspectRatio = 'wide' | 'square';

export interface BadgeExportItem {
  id: string;
  label: string;
  output: string;
}

