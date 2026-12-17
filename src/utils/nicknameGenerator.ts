import type { NicknameCategory, NicknameResultItem } from '../types';
import { generateStyledFonts } from './unicodeFonts';

interface NicknameTemplate {
  id: string;
  templateName: string;
  category: Exclude<NicknameCategory, 'all'>;
  left: string;
  right: string;
  fontStyleId: string;
  defaultClan?: string;
}

const NICKNAME_TEMPLATES: NicknameTemplate[] = [
  // Royal
  { id: 'royal-crown', templateName: 'King Crown', category: 'royal', left: '♛ ', right: ' ♛', fontStyleId: 'bold-cursive' },
  { id: 'royal-emperor', templateName: 'Emperor Wings', category: 'royal', left: '꧁༺ ', right: ' ༻꧂', fontStyleId: 'bold-serif' },
  { id: 'royal-scepter', templateName: 'Royal Emblem', category: 'royal', left: '♔『', right: '』♔', fontStyleId: 'double-struck' },
  { id: 'royal-crest', templateName: 'Monarch Crest', category: 'royal', left: '꧁•', right: '•꧂', fontStyleId: 'bold-gothic' },
  { id: 'royal-diamond', templateName: 'Crown Diamond', category: 'royal', left: '❖♛ ', right: ' ♛❖', fontStyleId: 'small-caps' },
  { id: 'royal-ace', templateName: 'Royal Spade', category: 'royal', left: '♠ ', right: ' ♠', fontStyleId: 'bold-serif', defaultClan: 'OP' },

  // Fire / Combat (FF / BGMI)
  { id: 'fire-blade', templateName: 'Crossed Blades', category: 'fire', left: '⚔️ ', right: ' ⚔️', fontStyleId: 'sans-bold-italic' },
  { id: 'fire-blaze', templateName: 'Blaze Strike', category: 'fire', left: '🔥 ', right: ' 🔥', fontStyleId: 'bold-gothic' },
  { id: 'fire-bolt', templateName: 'Thunder Volt', category: 'fire', left: '⚡', right: '⚡', fontStyleId: 'sans-bold', defaultClan: 'YT' },
  { id: 'fire-fang', templateName: 'Clan Tag Frame', category: 'fire', left: '▄︻デ', right: '══━一', fontStyleId: 'sans-bold' },
  { id: 'fire-skull', templateName: 'Phantom Raider', category: 'fire', left: '☠️【', right: '】☠️', fontStyleId: 'gothic-fraktur' },
  { id: 'fire-star', templateName: 'Apex Sniper', category: 'fire', left: '★彡 ', right: ' 彡★', fontStyleId: 'bold-italic-serif' },

  // Minimal (Insta Bio / Clean)
  { id: 'min-bracket', templateName: 'Clean Brackets', category: 'minimal', left: '「', right: '」', fontStyleId: 'small-caps' },
  { id: 'min-dot', templateName: 'Minimal Dots', category: 'minimal', left: '• ', right: ' •', fontStyleId: 'sans-bold' },
  { id: 'min-double', templateName: 'Editorial Line', category: 'minimal', left: '│ ', right: ' │', fontStyleId: 'monospace' },
  { id: 'min-angle', templateName: 'Sharp Angle', category: 'minimal', left: '《 ', right: ' 》', fontStyleId: 'italic-serif' },
  { id: 'min-wave', templateName: 'Bio Wave', category: 'minimal', left: '〰 ', right: ' 〰', fontStyleId: 'italic-script' },
  { id: 'min-check', templateName: 'Verified Bio', category: 'minimal', left: '', right: ' ✓', fontStyleId: 'sans-bold' },

  // Cute (Sparkle / Aesthetic / Heart)
  { id: 'cute-sparkle', templateName: 'Starlight Sparkle', category: 'cute', left: '✧･ﾟ ', right: ' ･ﾟ✧', fontStyleId: 'italic-script' },
  { id: 'cute-heart', templateName: 'Rose Heart', category: 'cute', left: '♡ ', right: ' ♡', fontStyleId: 'bold-cursive' },
  { id: 'cute-petal', templateName: 'Sakura Blossom', category: 'cute', left: '✿ ', right: ' ✿', fontStyleId: 'bubble-circled' },
  { id: 'cute-moon', templateName: 'Crescent Moon', category: 'cute', left: '☾ ', right: ' ☽', fontStyleId: 'small-caps' },
  { id: 'cute-ribbon', templateName: 'Sweet Ribbon', category: 'cute', left: '୨୧ ', right: ' ୨୧', fontStyleId: 'bold-cursive' },
  { id: 'cute-star', templateName: 'Starry Bubble', category: 'cute', left: '✩ ', right: ' ✩', fontStyleId: 'parenthesized' },
];

export const CURATED_CLAN_TAGS = ['', 'FF', 'BGMI', 'OP', 'YT', 'PRO', 'IND', 'VIP'];

export function generateNicknames(
  rawName: string,
  category: NicknameCategory = 'all',
  clanTag = ''
): NicknameResultItem[] {
  const cleanName = rawName.trim().length > 0 ? rawName.trim() : 'Shadow';
  const cleanClan = clanTag.trim();

  const styledList = generateStyledFonts(cleanName, 'all');
  const styleMap = new Map(styledList.map((s) => [s.id, s.output]));

  const clanStyledMap = cleanClan
    ? new Map(generateStyledFonts(cleanClan.toLowerCase(), 'all').map((s) => [s.id, s.output]))
    : null;

  return NICKNAME_TEMPLATES.filter((t) => category === 'all' || t.category === category).map(
    (tpl) => {
      const styledName = styleMap.get(tpl.fontStyleId) ?? cleanName;
      const effectiveClan = cleanClan
        ? `${clanStyledMap?.get('small-caps') ?? cleanClan}・`
        : tpl.defaultClan && !cleanClan
        ? ''
        : '';

      const output = `${tpl.left}${effectiveClan}${styledName}${tpl.right}`;
      return {
        id: tpl.id,
        templateName: tpl.templateName,
        category: tpl.category,
        output,
      };
    }
  );
}

export function buildWhatsAppShareUrl(message: string, url?: string): string {
  const fullText = url ? `${message} ${url}` : message;
  return `https://wa.me/?text=${encodeURIComponent(fullText)}`;
}
