import type { FontCategory, FontStyleItem } from '../types';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function buildCharMap(
  upperChars: string,
  lowerChars: string,
  digitChars?: string
): Record<string, string> {
  const map: Record<string, string> = {};
  const uArr = Array.from(upperChars);
  const lArr = Array.from(lowerChars);

  for (let i = 0; i < UPPER.length; i++) {
    if (uArr[i]) map[UPPER[i]] = uArr[i];
  }
  for (let i = 0; i < LOWER.length; i++) {
    if (lArr[i]) map[LOWER[i]] = lArr[i];
  }
  if (digitChars) {
    const dArr = Array.from(digitChars);
    for (let i = 0; i < DIGITS.length; i++) {
      if (dArr[i]) map[DIGITS[i]] = dArr[i];
    }
  }
  return map;
}

function mapText(input: string, charMap: Record<string, string>): string {
  return Array.from(input)
    .map((ch) => charMap[ch] ?? ch)
    .join('');
}

function applyCombining(input: string, mark: string, skipSpaces = true): string {
  return Array.from(input)
    .map((ch) => {
      if (skipSpaces && /\s/.test(ch)) return ch;
      return ch + mark;
    })
    .join('');
}

function applySpaced(input: string, separator = ' '): string {
  return Array.from(input).join(separator);
}

export function toSpongeCase(input: string): string {
  let letterIdx = 0;
  return Array.from(input)
    .map((ch) => {
      if (!/[a-zA-Z]/.test(ch)) return ch;
      const out = letterIdx % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase();
      letterIdx++;
      return out;
    })
    .join('');
}

// 1. Bold Serif
const MAP_BOLD_SERIF = buildCharMap(
  '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙',
  '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳',
  '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'
);

// 2. Italic Serif (includes Planck constant h = ℎ)
const MAP_ITALIC_SERIF = buildCharMap(
  '𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍',
  '𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧'
);

// 3. Bold Italic Serif
const MAP_BOLD_ITALIC_SERIF = buildCharMap(
  '𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁',
  '𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛'
);

// 4. Sans-Serif Bold
const MAP_SANS_BOLD = buildCharMap(
  '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭',
  '𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇',
  '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵'
);

// 5. Sans-Serif Italic
const MAP_SANS_ITALIC = buildCharMap(
  '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡',
  '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻'
);

// 6. Sans-Serif Bold Italic
const MAP_SANS_BOLD_ITALIC = buildCharMap(
  '𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕',
  '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯'
);

// 7. Cursive / Script
const MAP_SCRIPT = buildCharMap(
  '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
  '𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏'
);

// 8. Bold Cursive / Script
const MAP_BOLD_SCRIPT = buildCharMap(
  '𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩',
  '𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃'
);

// 9. Gothic / Fraktur
const MAP_FRAKTUR = buildCharMap(
  '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ',
  '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷'
);

// 10. Bold Gothic / Fraktur
const MAP_BOLD_FRAKTUR = buildCharMap(
  '𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅',
  '𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟'
);

// 11. Double-Struck
const MAP_DOUBLE_STRUCK = buildCharMap(
  '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ',
  '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫',
  '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡'
);

// 12. Fullwidth Vaporwave
const MAP_MONOSPACE = buildCharMap(
  'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ',
  'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ',
  '０１２３４５６７８９'
);

const MAP_TRUE_MONOSPACE = buildCharMap(
  '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉',
  '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣',
  '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿'
);

// 13. Bubble / Circled
const MAP_BUBBLE = buildCharMap(
  'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ',
  'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
  '⓪①②③④⑤⑥⑦⑧⑨'
);

// 14. Black Bubble / Negative Circled
const MAP_DARK_BUBBLE = buildCharMap(
  '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
  '🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩',
  '⓿❶❷❸❹❺❻❼❽❾'
);

// 15. Squared
const MAP_SQUARED = buildCharMap(
  '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉',
  '🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉'
);

// 16. Dark / Negative Squared
const MAP_DARK_SQUARED = buildCharMap(
  '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉',
  '🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉'
);

// 17. Small Caps
const MAP_SMALL_CAPS = buildCharMap(
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  'ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ'
);

// 18. Parenthesized
const MAP_PARENTHESIZED = buildCharMap(
  '🄐🄑🄒🄓🄔🄕🄖🄗🄘🄙🄚🄛🄜🄝🄞🄟🄠🄡🄢🄣🄤🄥🄦🄧🄨🄩',
  '⒜⒝⒞⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵',
  '0⑴⑵⑶⑷⑸⑹⑺⑻⑼'
);

// 19. Superscript Tiny
const MAP_TINY = buildCharMap(
  'ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ',
  'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ',
  '⁰¹²³⁴⁵⁶⁷⁸⁹'
);

// 20. Subscript Mini
const MAP_SUBSCRIPT = buildCharMap(
  'ₐBCDₑFGHᵢⱼKLMNₒPQᵣSTᵤVWₓYZ',
  'ₐbcdₑfghᵢⱼklmnₒpqᵣstᵤvwₓyz',
  '₀₁₂₃₄₅₆₇₈₉'
);

// 21. Regional Indicator / Wide Badge
const MAP_REGIONAL = buildCharMap(
  '🇦🇧🇨🇩🇪🇫🇬🇭🇮🇯🇰🇱🇲🇳🇴🇵🇶🇷🇸🇹🇺🇻🇼🇽🇾🇿',
  '🇦🇧🇨🇩🇪🇫🇬🇭🇮🇯🇰🇱🇲🇳🇴🇵🇶🇷🇸🇹🇺🇻🇼🇽🇾🇿'
);

// 22. Currency & Symbol Stylized
const MAP_SYMBOL_MIX = buildCharMap(
  '₳฿₵ĐɆ₣₲ⱧłJ₭Ⱡ₥₦Ø₱QⱤ₴₮ɄV₩Ӿ¥Ⱬ',
  '₳฿₵đɇ₣₲ⱨɨɉ₭ł₥₦ø₱qɽ₴₮ʉv₩ӿɏƶ'
);

// 23. Aesthetic Curve / Asian-inspired
const MAP_CURVE_EXOTIC = buildCharMap(
  '卂乃匚刀モ下ム卄工ＪＫㄥ爪れ口ㄗＱ尺Ｓ匕ＵＶ山メㄚ乙',
  '卂乃匚刀モ下ム卄工ＪＫㄥ爪れ口ㄗＱ尺Ｓ匕ＵＶ山メㄚ乙'
);

// 24. Katakana-Style Aesthetic
const MAP_KATAKANA = buildCharMap(
  'ﾑ乃ᄃり乇ｷムんﾉﾌズﾚﾶ刀のりｱゐ尺丂ｲひ√Wﾒﾘ乙',
  'ﾑ乃ᄃり乇ｷムんﾉﾌズﾚﾶ刀のりｱゐ尺丂ｲひ√wﾒﾘ乙'
);

// 25. Dot / Accent Stylized
const MAP_ACCENT_SOFT = buildCharMap(
  'ÄƁĊĎË₣ĠĤÏĴĶĻṀŅÖƤQŘŚŤÜVẄẌŸŻ',
  'äḅċďëƒġḧïĵķĺṁņöṗqřśťüṿẅẍÿż'
);

// 26. Upside-Down flip map
const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ',
  i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd',
  q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x',
  y: 'ʎ', z: 'z',
  A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H',
  I: 'I', J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ',
  Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X',
  Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ',
  '6': '9', '7': 'ㄥ', '8': '8', '9': '6',
  '.': '˙', ',': "'", '?': '¿', '!': '¡', "'": ',', '"': '„',
  '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{',
  '<': '>', '>': '<', '&': '⅋', '_': '‾',
};

export function toUpsideDown(input: string): string {
  return Array.from(input)
    .reverse()
    .map((ch) => UPSIDE_DOWN_MAP[ch] ?? ch)
    .join('');
}

const ZALGO_UP = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311'];
const ZALGO_MID = ['\u0315', '\u031b', '\u0340', '\u0341'];
const ZALGO_DOWN = ['\u0316', '\u0317', '\u0318', '\u0319', '\u0323', '\u0329'];

export function toZalgoGlitch(input: string, intensity: 'mild' | 'heavy' = 'mild'): string {
  return Array.from(input)
    .map((ch, idx) => {
      if (/\s/.test(ch)) return ch;
      const up = ZALGO_UP[idx % ZALGO_UP.length];
      const down = ZALGO_DOWN[(idx * 3) % ZALGO_DOWN.length];
      if (intensity === 'mild') {
        return ch + up + down;
      }
      const mid = ZALGO_MID[(idx * 2) % ZALGO_MID.length];
      const up2 = ZALGO_UP[(idx + 2) % ZALGO_UP.length];
      return ch + up + up2 + mid + down;
    })
    .join('');
}

interface FontDef {
  id: string;
  name: string;
  category: Exclude<FontCategory, 'all'>;
  transform: (text: string) => string;
}

const FONT_DEFINITIONS: FontDef[] = [
  // Serif & Sans-Serif (12)
  { id: 'bold-serif', name: 'Bold Serif', category: 'serif-sans', transform: (t) => mapText(t, MAP_BOLD_SERIF) },
  { id: 'italic-serif', name: 'Italic Serif', category: 'serif-sans', transform: (t) => mapText(t, MAP_ITALIC_SERIF) },
  { id: 'bold-italic-serif', name: 'Bold Italic Serif', category: 'serif-sans', transform: (t) => mapText(t, MAP_BOLD_ITALIC_SERIF) },
  { id: 'sans-bold', name: 'Sans Bold', category: 'serif-sans', transform: (t) => mapText(t, MAP_SANS_BOLD) },
  { id: 'sans-italic', name: 'Sans Italic', category: 'serif-sans', transform: (t) => mapText(t, MAP_SANS_ITALIC) },
  { id: 'sans-bold-italic', name: 'Sans Bold Italic', category: 'serif-sans', transform: (t) => mapText(t, MAP_SANS_BOLD_ITALIC) },
  { id: 'double-struck', name: 'Double-Struck', category: 'serif-sans', transform: (t) => mapText(t, MAP_DOUBLE_STRUCK) },
  { id: 'monospace', name: 'Monospace', category: 'serif-sans', transform: (t) => mapText(t, MAP_TRUE_MONOSPACE) },
  { id: 'small-caps', name: 'Small Caps', category: 'serif-sans', transform: (t) => mapText(t, MAP_SMALL_CAPS) },
  { id: 'tiny-superscript', name: 'Superscript Tiny', category: 'serif-sans', transform: (t) => mapText(t, MAP_TINY) },
  { id: 'subscript-mini', name: 'Subscript Mini', category: 'serif-sans', transform: (t) => mapText(t, MAP_SUBSCRIPT) },
  { id: 'sponge-case', name: 'Alternating Sponge Case', category: 'serif-sans', transform: (t) => toSpongeCase(t) },

  // Script & Gothic (14)
  { id: 'italic-script', name: 'Italic Script', category: 'script-gothic', transform: (t) => mapText(t, MAP_SCRIPT) },
  { id: 'bold-cursive', name: 'Bold Cursive', category: 'script-gothic', transform: (t) => mapText(t, MAP_BOLD_SCRIPT) },
  { id: 'gothic-fraktur', name: 'Gothic / Fraktur', category: 'script-gothic', transform: (t) => mapText(t, MAP_FRAKTUR) },
  { id: 'bold-gothic', name: 'Bold Gothic', category: 'script-gothic', transform: (t) => mapText(t, MAP_BOLD_FRAKTUR) },
  { id: 'royal-cursive-crown', name: 'Royal Cursive Crown', category: 'script-gothic', transform: (t) => `♛ ${mapText(t, MAP_BOLD_SCRIPT)} ♛` },
  { id: 'crown-wrapped-serif', name: 'Crown-Wrapped Serif', category: 'script-gothic', transform: (t) => `♔ ${mapText(t, MAP_BOLD_SERIF)} ♔` },
  { id: 'wing-wrapped-gothic', name: 'Wing-Wrapped Gothic', category: 'script-gothic', transform: (t) => `꧁༺ ${mapText(t, MAP_BOLD_FRAKTUR)} ༻꧂` },
  { id: 'dark-gothic-blade', name: 'Gothic Blade', category: 'script-gothic', transform: (t) => `⚔ ${mapText(t, MAP_BOLD_FRAKTUR)} ⚔` },
  { id: 'soft-accent', name: 'Soft Accent', category: 'script-gothic', transform: (t) => mapText(t, MAP_ACCENT_SOFT) },
  { id: 'exotic-curve', name: 'Exotic Curve', category: 'script-gothic', transform: (t) => mapText(t, MAP_CURVE_EXOTIC) },
  { id: 'katakana-aesthetic', name: 'Katakana-Style Aesthetic', category: 'script-gothic', transform: (t) => mapText(t, MAP_KATAKANA) },
  { id: 'arrow-decorated', name: 'Arrow-Decorated', category: 'script-gothic', transform: (t) => `➳ ${mapText(t, MAP_BOLD_SCRIPT)} ➳` },
  { id: 'heart-framed', name: 'Heart-Framed Script', category: 'script-gothic', transform: (t) => `❥ ${mapText(t, MAP_SCRIPT)} ❥` },
  { id: 'cursive-spaced', name: 'Cursive Spaced', category: 'script-gothic', transform: (t) => applySpaced(mapText(t, MAP_BOLD_SCRIPT), ' ') },

  // Bubble & Boxed (14)
  { id: 'bubble-circled', name: 'Bubble / Circled', category: 'boxed-bubble', transform: (t) => mapText(t, MAP_BUBBLE) },
  { id: 'dark-bubble', name: 'Black Bubble', category: 'boxed-bubble', transform: (t) => mapText(t, MAP_DARK_BUBBLE) },
  { id: 'squared', name: 'Squared', category: 'boxed-bubble', transform: (t) => mapText(t, MAP_SQUARED) },
  { id: 'dark-squared', name: 'Boxed Dark Squares', category: 'boxed-bubble', transform: (t) => mapText(t, MAP_DARK_SQUARED) },
  { id: 'parenthesized', name: 'Parenthesized Letters', category: 'boxed-bubble', transform: (t) => mapText(t, MAP_PARENTHESIZED) },
  { id: 'wide-regional', name: 'Wide Badge', category: 'boxed-bubble', transform: (t) => mapText(t, MAP_REGIONAL) },
  { id: 'bracketed-sans', name: 'Corner Bracketed', category: 'boxed-bubble', transform: (t) => `『 ${mapText(t, MAP_SANS_BOLD)} 』` },
  { id: 'lenticular-bold', name: 'Lenticular Bold', category: 'boxed-bubble', transform: (t) => `【 ${mapText(t, MAP_BOLD_SERIF)} 】` },
  { id: 'heavy-block-box', name: 'Heavy Block Frame', category: 'boxed-bubble', transform: (t) => `▛ ${mapText(t, MAP_SANS_BOLD)} ▟` },
  { id: 'double-angle-caps', name: 'Double Angle', category: 'boxed-bubble', transform: (t) => `« ${mapText(t, MAP_SMALL_CAPS)} »` },
  { id: 'diamond-frame', name: 'Diamond Frame', category: 'boxed-bubble', transform: (t) => `❖ ${mapText(t, MAP_DOUBLE_STRUCK)} ❖` },
  { id: 'star-banner', name: 'Star Banner', category: 'boxed-bubble', transform: (t) => `★彡 ${mapText(t, MAP_DOUBLE_STRUCK)} 彡★` },
  { id: 'currency-symbol', name: 'Symbol Mix', category: 'boxed-bubble', transform: (t) => mapText(t, MAP_SYMBOL_MIX) },
  { id: 'double-struck-spaced', name: 'Double-Struck Spaced', category: 'boxed-bubble', transform: (t) => applySpaced(mapText(t, MAP_DOUBLE_STRUCK), ' ') },

  // Aesthetic, Flipped & Combining FX (27) -> Total 67 real Unicode styles
  { id: 'fullwidth-vaporwave', name: 'Wide Fullwidth Vaporwave', category: 'aesthetic-fx', transform: (t) => mapText(t, MAP_MONOSPACE) },
  { id: 'aesthetic-spaced', name: 'Aesthetic Spaced', category: 'aesthetic-fx', transform: (t) => applySpaced(mapText(t, MAP_SMALL_CAPS), ' ') },
  { id: 'wide-spaced-bold', name: 'Wide Spaced Bold', category: 'aesthetic-fx', transform: (t) => applySpaced(mapText(t, MAP_SANS_BOLD), ' ') },
  { id: 'dotted-spaced', name: 'Dot Spaced', category: 'aesthetic-fx', transform: (t) => applySpaced(mapText(t, MAP_SANS_BOLD), '·') },
  { id: 'star-spaced', name: 'Star Spaced', category: 'aesthetic-fx', transform: (t) => applySpaced(mapText(t, MAP_SMALL_CAPS), '✦') },
  { id: 'upside-down', name: 'Upside-Down', category: 'aesthetic-fx', transform: (t) => toUpsideDown(t) },
  { id: 'mirror-reverse', name: 'Mirror / Reverse Text', category: 'aesthetic-fx', transform: (t) => Array.from(mapText(t, MAP_SANS_BOLD)).reverse().join('') },
  { id: 'mirror-plain', name: 'Reverse Plain', category: 'aesthetic-fx', transform: (t) => Array.from(t).reverse().join('') },
  { id: 'strikethrough', name: 'Strikethrough', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u0336') },
  { id: 'slash-through', name: 'Slash-Through', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u0337') },
  { id: 'tilde-through', name: 'Tilde Overlay', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u0334') },
  { id: 'underline', name: 'Underline', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u0332') },
  { id: 'double-underline', name: 'Double-Underline', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u0333') },
  { id: 'overline', name: 'Overline', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u0305') },
  { id: 'dotted-above', name: 'Dotted-Above', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u0307') },
  { id: 'ring-above', name: 'Ring-Above', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u030a') },
  { id: 'wave-underline', name: 'Wave Accent', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u0330') },
  { id: 'seagull-underline', name: 'Seagull Accent', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u033c') },
  { id: 'arrow-underline', name: 'Arrow Accent', category: 'aesthetic-fx', transform: (t) => applyCombining(t, '\u034e') },
  { id: 'glitch-zalgo-mild', name: 'Glitch / Zalgo Light', category: 'aesthetic-fx', transform: (t) => toZalgoGlitch(t, 'mild') },
  { id: 'glitch-zalgo-heavy', name: 'Glitch / Zalgo Heavy', category: 'aesthetic-fx', transform: (t) => toZalgoGlitch(t, 'heavy') },
  { id: 'sparkle-bio', name: 'Instagram Bio Sparkle', category: 'aesthetic-fx', transform: (t) => `✧･ﾟ: *✧･ﾟ:* ${mapText(t, MAP_SCRIPT)} *:･ﾟ✧*:･ﾟ✧` },
  { id: 'sparkle-framed-bold', name: 'Sparkle-Framed', category: 'aesthetic-fx', transform: (t) => `✨ ${mapText(t, MAP_SANS_BOLD)} ✨` },
  { id: 'aesthetic-wings', name: 'Wing-Wrapped', category: 'aesthetic-fx', transform: (t) => `꧁ ${mapText(t, MAP_BOLD_SCRIPT)} ꧂` },
  { id: 'fire-framed', name: 'Fire-Framed', category: 'aesthetic-fx', transform: (t) => `🔥 ${mapText(t, MAP_SANS_BOLD_ITALIC)} 🔥` },
  { id: 'sword-duel', name: 'Sword-Framed', category: 'aesthetic-fx', transform: (t) => `🗡️ ${mapText(t, MAP_BOLD_FRAKTUR)} 🗡️` },
  { id: 'lightning-gamer', name: 'Lightning Gamer', category: 'aesthetic-fx', transform: (t) => `⚡ ${mapText(t, MAP_SANS_BOLD_ITALIC)} ⚡` },
];

export const TOTAL_FONT_STYLE_COUNT = FONT_DEFINITIONS.length;

export function generateStyledFonts(
  rawInput: string,
  category: FontCategory = 'all'
): FontStyleItem[] {
  const effectiveInput = rawInput.trim().length > 0 ? rawInput : 'Stylish Text';
  return FONT_DEFINITIONS.filter((def) => {
    if (category === 'all') return true;
    if (category === def.category) return true;
    const n = def.name.toLowerCase();
    if (
      category === 'aesthetic' &&
      (def.category === 'aesthetic-fx' ||
        n.includes('aesthetic') ||
        n.includes('sparkle') ||
        n.includes('vaporwave'))
    ) {
      return true;
    }
    if (category === 'gothic' && (n.includes('gothic') || n.includes('fraktur'))) {
      return true;
    }
    if (category === 'cursive' && (n.includes('cursive') || n.includes('script'))) {
      return true;
    }
    if (
      category === 'symbols' &&
      (def.category === 'boxed-bubble' ||
        n.includes('symbol') ||
        n.includes('bubble') ||
        n.includes('squared') ||
        n.includes('frame') ||
        n.includes('banner'))
    ) {
      return true;
    }
    return false;
  }).map((def) => ({
    id: def.id,
    name: def.name,
    category: def.category,
    output: def.transform(effectiveInput),
  }));
}
