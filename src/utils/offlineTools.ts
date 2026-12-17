export const BRAILLE_BLANK = '\u2800';

/**
 * Converts multi-line bios so blank/empty lines use real Unicode Braille Pattern Blank (U+2800),
 * preventing Instagram from collapsing empty lines inside bios and captions.
 */
export function formatInstagramInvisibleBreaks(rawBio: string): string {
  const lines = rawBio.split(/\r?\n/);
  return lines
    .map((line) => {
      if (line.trim().length === 0) {
        return BRAILLE_BLANK;
      }
      return line.trimEnd();
    })
    .join('\n');
}

export type RepeatSeparator = 'newline' | 'space' | 'none';

/**
 * Repeats any styled text or symbol 1 to 500 times with the chosen separator.
 */
export function repeatStyledText(
  rawText: string,
  count: number,
  separator: RepeatSeparator
): string {
  const base = rawText.length > 0 ? rawText : '❤️';
  const clamped = Math.max(1, Math.min(500, Math.floor(Number.isFinite(count) ? count : 1)));
  const joiner = separator === 'newline' ? '\n' : separator === 'space' ? ' ' : '';
  return Array.from({ length: clamped }, () => base).join(joiner);
}

const ZALGO_UP = [
  '\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310',
  '\u0352', '\u0357', '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343',
];
const ZALGO_MID = [
  '\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327',
  '\u0328', '\u0334', '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e',
];
const ZALGO_DOWN = [
  '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f',
  '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c',
];

/**
 * Deterministic Glitch / Zalgo Cyber Text Mixer (intensity 1 to 10).
 */
export function generateZalgoText(rawText: string, intensity: number): string {
  const source = rawText.length > 0 ? rawText : 'CYBER GLITCH';
  const level = Math.max(1, Math.min(10, Math.round(Number.isFinite(intensity) ? intensity : 3)));
  const upCount = Math.max(1, Math.ceil(level * 0.6));
  const midCount = level >= 3 ? Math.ceil(level * 0.35) : 0;
  const downCount = Math.max(1, Math.ceil(level * 0.6));

  let charIndex = 0;
  return Array.from(source)
    .map((ch) => {
      if (/\s/.test(ch)) {
        charIndex += 1;
        return ch;
      }
      let out = ch;
      for (let i = 0; i < upCount; i++) {
        out += ZALGO_UP[(charIndex * 7 + i * 3) % ZALGO_UP.length];
      }
      for (let i = 0; i < midCount; i++) {
        out += ZALGO_MID[(charIndex * 5 + i * 4) % ZALGO_MID.length];
      }
      for (let i = 0; i < downCount; i++) {
        out += ZALGO_DOWN[(charIndex * 11 + i * 5) % ZALGO_DOWN.length];
      }
      charIndex += 1;
      return out;
    })
    .join('');
}

const MORSE_TABLE: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', '!': '-.-.--',
  '-': '-....-', '/': '-..-.', '@': '.--.-.', ':': '---...',
};

const REVERSE_MORSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_TABLE).map(([char, code]) => [code, char])
);

export function encodeMorse(plainText: string): string {
  if (!plainText.trim()) return '';
  return plainText
    .trim()
    .toUpperCase()
    .split(/\s+/)
    .map((word) =>
      Array.from(word)
        .map((ch) => MORSE_TABLE[ch] ?? '')
        .filter(Boolean)
        .join(' ')
    )
    .filter(Boolean)
    .join(' / ');
}

export function decodeMorse(morseText: string): string {
  if (!morseText.trim()) return '';
  return morseText
    .trim()
    .split(/\s*\/\s*|\s{3,}/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .map((token) => REVERSE_MORSE[token] ?? '')
        .join('')
    )
    .filter(Boolean)
    .join(' ');
}

export function encodeBinary(plainText: string): string {
  if (!plainText) return '';
  const bytes = new TextEncoder().encode(plainText);
  return Array.from(bytes)
    .map((b) => b.toString(2).padStart(8, '0'))
    .join(' ');
}

export function decodeBinary(binaryText: string): string {
  const cleaned = binaryText.trim();
  if (!cleaned) return '';
  const chunks = cleaned.includes(' ')
    ? cleaned.split(/\s+/)
    : cleaned.match(/[01]{1,8}/g) ?? [];
  const bytes: number[] = [];
  for (const chunk of chunks) {
    if (!/^[01]{1,8}$/.test(chunk)) continue;
    bytes.push(parseInt(chunk, 2));
  }
  if (bytes.length === 0) return '';
  return new TextDecoder().decode(new Uint8Array(bytes));
}

export interface ClanHandleResult {
  id: string;
  tag: string;
  handle: string;
}

const CLAN_HANDLE_RECIPES: Array<{
  id: string;
  tag: string;
  build: (name: string) => string;
}> = [
  { id: 'yt-divider', tag: 'YT', build: (n) => `${n}・YT` },
  { id: 'op-prefix', tag: 'OP', build: (n) => `OP×${n}` },
  { id: 'ff-katakana', tag: 'FF', build: (n) => `FFメ${n}` },
  { id: 'x-crown', tag: 'X', build: (n) => `X么${n}么X` },
  { id: '999-star', tag: '999', build: (n) => `${n}彡999` },
  { id: 'live-tsu', tag: 'LIVE', build: (n) => `${n}ツLIVE` },
  { id: 'yt-pro', tag: 'YT', build: (n) => `YT•${n}•OP` },
  { id: 'ff-squad', tag: 'FF', build: (n) => `꧁${n}・FF꧂` },
  { id: 'op-blade', tag: 'OP', build: (n) => `⚔${n}×OP` },
  { id: '999-clan', tag: '999', build: (n) => `999メ${n}` },
  { id: 'x-minimal', tag: 'X', build: (n) => `x•${n}•x` },
  { id: 'live-stream', tag: 'LIVE', build: (n) => `『${n}』LIVE` },
];

/**
 * Generates 12 ready-to-copy gaming clan handles combining a base name with
 * YT, OP, FF, X, 999, LIVE tags and Unicode dividers.
 */
export function generateClanHandles(baseName: string): ClanHandleResult[] {
  const clean = baseName.trim() || 'Shadow';
  return CLAN_HANDLE_RECIPES.map((r) => ({
    id: r.id,
    tag: r.tag,
    handle: r.build(clean),
  }));
}
