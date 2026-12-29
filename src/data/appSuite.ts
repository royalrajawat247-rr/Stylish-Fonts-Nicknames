import type { BilingualText } from '../types';

export const URL_JOBREADY = 'https://' + 'jobready-resume-cv-maker' + '.web.app/';
export const URL_PUREPDF = 'https://' + 'purepdf-offline-pdf-scan-72f70' + '.web.app/';
export const URL_ROYAL_VAULT = 'https://' + 'calculator-royal-vault' + '.web.app/';
export const URL_DIGITAL_SEVA = 'https://' + 'rr-digital-seva' + '.web.app/';
export const URL_STYLISH_FONTS = 'https://' + 'stylish-fonts-nicknames' + '.web.app/';
export const URL_BILLBOOK = 'https://' + 'billbook-gst-udhaar-khata' + '.web.app/';

export const INSTAGRAM_HANDLE = '@rrtech_labs_official';
export const URL_INSTAGRAM = [
  'https:/',
  'instagram.com',
  'rrtech_labs_official?fqnt=M2Roa2lvM2JwbW0x',
].join('/');
export const URL_TELEGRAM = ['https:/', 't.me', 'rrtechlabs_official'].join('/');
export const URL_WHATSAPP_CHANNEL = [
  'https:/',
  'whatsapp.com',
  'channel/0029VbAJ6Hf7j6gE2eUF6a2Z',
].join('/');

export const URL_MAIN_WEBSITE = 'https://' + 'rr-tech-labs' + '.web.app/';
export const APP_VERSION = 'v3.0';

export const SUPPORT_EMAIL = 'royalrajawat247' + '@' + 'gmail.com';

export type SocialChannelKind = 'instagram' | 'telegram' | 'whatsapp';

export interface SocialChannelItem {
  id: SocialChannelKind;
  title: BilingualText;
  subtitle: BilingualText;
  ctaLabel: BilingualText;
  url: string;
  ctaClass: string;
}

export const LIVE_APP_PILL_CLASS =
  'inline-flex h-7 shrink-0 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/12 px-2.5 text-[11px] font-bold text-emerald-200 shadow-[0_0_10px_rgba(52,211,153,0.16)] transition-colors hover:border-emerald-300/65 hover:bg-emerald-500/20';

export const OFFICIAL_SOCIAL_CHANNELS: SocialChannelItem[] = [
  {
    id: 'instagram',
    title: { en: 'Instagram', hi: 'Instagram' },
    subtitle: { en: INSTAGRAM_HANDLE, hi: INSTAGRAM_HANDLE },
    ctaLabel: { en: 'Follow ↗', hi: 'फ़ॉलो ↗' },
    url: URL_INSTAGRAM,
    ctaClass:
      'border border-rose-500/40 bg-rose-500/12 text-rose-200 shadow-[0_0_10px_rgba(244,63,94,0.16)] hover:border-rose-400/65 hover:bg-rose-500/20',
  },
  {
    id: 'telegram',
    title: { en: 'Telegram Channel', hi: 'टेलीग्राम चैनल' },
    subtitle: { en: '@rrtechlabs_official', hi: '@rrtechlabs_official' },
    ctaLabel: { en: 'Join ↗', hi: 'जॉइन ↗' },
    url: URL_TELEGRAM,
    ctaClass:
      'border border-sky-400/40 bg-sky-500/12 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.16)] hover:border-sky-300/65 hover:bg-sky-500/20',
  },
  {
    id: 'whatsapp',
    title: { en: 'WhatsApp Channel', hi: 'WhatsApp चैनल' },
    subtitle: { en: 'RR Tech Labs Updates', hi: 'RR Tech Labs अपडेट्स' },
    ctaLabel: { en: 'Join ↗', hi: 'जॉइन ↗' },
    url: URL_WHATSAPP_CHANNEL,
    ctaClass:
      'border border-emerald-400/40 bg-emerald-500/12 text-emerald-200 shadow-[0_0_10px_rgba(52,211,153,0.16)] hover:border-emerald-300/65 hover:bg-emerald-500/20',
  },
];

export type AppSuiteIconKind =
  | 'jobready'
  | 'purepdf'
  | 'royalvault'
  | 'digitalseva'
  | 'stylishfonts'
  | 'billbook'
  | 'royalludo'
  | 'astrovani'
  | 'quicktools'
  | 'royalguard';

export interface AppSuiteItem {
  id: string;
  name: string;
  subtitle: BilingualText;
  status: 'live' | 'coming-soon';
  statusLabel: BilingualText;
  iconKind: AppSuiteIconKind;
  url?: string;
}

export const APP_SUITE_LIST: AppSuiteItem[] = [
  {
    id: 'jobready-cv',
    name: 'JobReady CV',
    subtitle: { en: 'Resume & CV Maker', hi: 'रिज्यूमे और सीवी मेकर' },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    iconKind: 'jobready',
    url: URL_JOBREADY,
  },
  {
    id: 'purepdf-scanner',
    name: 'Pure PDF Scanner',
    subtitle: { en: 'Offline PDF & Scan', hi: 'ऑफलाइन PDF और स्कैनर' },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    iconKind: 'purepdf',
    url: URL_PUREPDF,
  },
  {
    id: 'royal-vault',
    name: 'Royal Vault',
    subtitle: { en: 'Calculator & Privacy Vault', hi: 'कैलकुलेटर और प्राइवेसी वॉल्ट' },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    iconKind: 'royalvault',
    url: URL_ROYAL_VAULT,
  },
  {
    id: 'rr-digital-seva',
    name: 'RR Digital Seva',
    subtitle: {
      en: 'Independent Citizen Guide (Non-Govt)',
      hi: 'स्वतंत्र नागरिक गाइड (गैर-सरकारी)',
    },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    iconKind: 'digitalseva',
    url: URL_DIGITAL_SEVA,
  },
  {
    id: 'stylish-fonts',
    name: 'Stylish Fonts & Nicknames',
    subtitle: { en: 'Fancy Text & Bio Studio', hi: 'फैंसी टेक्स्ट और बायो स्टूडियो' },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    iconKind: 'stylishfonts',
    url: URL_STYLISH_FONTS,
  },
  {
    id: 'billbook-gst',
    name: 'BillBook: GST & Udhaar Khata',
    subtitle: { en: 'GST Billing & Udhaar Ledger', hi: 'GST बिलिंग और उधार खाता' },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    iconKind: 'billbook',
    url: URL_BILLBOOK,
  },
  {
    id: 'royal-ludo',
    name: 'Royal Ludo: Apex Edition',
    subtitle: { en: '3D Board Game', hi: '3D बोर्ड गेम' },
    status: 'coming-soon',
    statusLabel: { en: 'Coming Soon', hi: 'जल्द आ रहा है' },
    iconKind: 'royalludo',
  },
  {
    id: 'astrovani',
    name: 'AstroVani: Desi Tarot & Kundli AI',
    subtitle: { en: 'Desi Tarot & Kundli Guide', hi: 'देसी टैरो और कुंडली गाइड' },
    status: 'coming-soon',
    statusLabel: { en: 'Coming Soon', hi: 'जल्द आ रहा है' },
    iconKind: 'astrovani',
  },
  {
    id: 'rr-quicktools',
    name: 'RR QuickTools Hub',
    subtitle: { en: 'Offline Utilities & Packs', hi: 'ऑफलाइन यूटिलिटी पैक' },
    status: 'coming-soon',
    statusLabel: { en: 'Coming Soon', hi: 'जल्द आ रहा है' },
    iconKind: 'quicktools',
  },
  {
    id: 'royal-guard',
    name: 'Royal Guard: 3D Smart Lock',
    subtitle: { en: '3D Voice & Privacy Lock', hi: '3D वॉइस और स्मार्ट लॉक' },
    status: 'coming-soon',
    statusLabel: { en: 'Coming Soon', hi: 'जल्द आ रहा है' },
    iconKind: 'royalguard',
  },
];

export const LIVE_APP_COUNT = APP_SUITE_LIST.filter((app) => app.status === 'live').length;

export interface FaqEntry {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-paste',
    question: {
      en: 'How do I paste stylish fonts into WhatsApp, Instagram, or games without changing my keyboard?',
      hi: 'बिना कीबोर्ड बदले WhatsApp, Instagram या गेम में स्टाइलिश फ़ॉन्ट कैसे पेस्ट करें?',
    },
    answer: {
      en: 'Tap "Copy" beside any font or nickname, open WhatsApp, Instagram, Free Fire, or BGMI, long-press inside the text/name box, and tap "Paste" — no third-party keyboard install needed.',
      hi: 'किसी भी फ़ॉन्ट या निकनेम के पास "Copy" दबाएं, WhatsApp, Instagram, Free Fire या BGMI खोलें, टेक्स्ट/नाम बॉक्स में लॉन्ग-प्रेस करें और "Paste" चुनें — किसी अलग कीबोर्ड की ज़रूरत नहीं।',
    },
  },
  {
    id: 'faq-favorites',
    question: {
      en: 'Are my saved fonts and gamer nicknames stored offline?',
      hi: 'क्या मेरे सेव किए गए फ़ॉन्ट और निकनेम ऑफलाइन सुरक्षित रहते हैं?',
    },
    answer: {
      en: 'Yes — saved fonts, favorites, and bio drafts remain in your phone\'s localStorage and work offline once loaded. Clearing browser site data removes them.',
      hi: 'हाँ — सेव्ड फ़ॉन्ट, पसंदीदा और बायो ड्राफ्ट आपके फ़ोन के localStorage में रहते हैं और लोड होने के बाद ऑफलाइन काम करते हैं। ब्राउज़र साइट डेटा साफ करने से वे हट जाते हैं।',
    },
  },
  {
    id: 'faq-privacy',
    question: {
      en: 'Is any text or nickname sent to a server?',
      hi: 'क्या मेरा लिखा हुआ टेक्स्ट या निकनेम किसी सर्वर पर भेजा जाता है?',
    },
    answer: {
      en: 'No — every Unicode style conversion happens instantaneously inside your browser on your device, and nothing you type is uploaded to any server.',
      hi: 'नहीं — हर यूनिकोड स्टाइल रूपांतरण तुरंत आपके डिवाइस के ब्राउज़र में होता है, और आप जो लिखते हैं वह किसी भी सर्वर पर अपलोड नहीं होता।',
    },
  },
];

export interface WhatsNewEntry {
  id: string;
  title: BilingualText;
  detail: BilingualText;
}

export const WHATS_NEW_ITEMS: WhatsNewEntry[] = [
  {
    id: 'wn-1',
    title: {
      en: '67 Real Unicode Font Styles',
      hi: '67 असली यूनिकोड फ़ॉन्ट स्टाइल्स',
    },
    detail: {
      en: 'Instant Bold Serif, Cursive, Gothic, Bubble, Subscript/Superscript, Sponge Case, Katakana Aesthetic, Upside-Down, and Glitch styles ready for 1-tap Copy.',
      hi: 'बोल्ड सेरिफ़, कर्सिव, गॉथिक, बबल, सबस्क्रिप्ट/सुपरस्क्रिप्ट, स्पंज केस और ग्लिच स्टाइल्स तुरंत कॉपी करने के लिए तैयार।',
    },
  },
  {
    id: 'wn-2',
    title: {
      en: 'FF / BGMI & Insta Nickname Builder',
      hi: 'FF / BGMI और इंस्टा निकनेम बिल्डर',
    },
    detail: {
      en: 'Combine your name and clan tag with curated crowns, wings, swords, stars, and fire symbols, plus unlimited local Favorites.',
      hi: 'अपने नाम व क्लैन टैग को क्राउन, विंग्स, तलवार, स्टार और फायर सिंबल के साथ जोड़ें और मुफ्त सेव करें।',
    },
  },
  {
    id: 'wn-3',
    title: {
      en: '3D AMOLED Scenes & Emoji Deck',
      hi: '3D AMOLED दृश्य और इमोजी डेक',
    },
    detail: {
      en: 'Cycle 4 Pure AMOLED 3D scenes with the top-right orb and decorate faster using Faces, Symbols, Animals, and Flags tabs.',
      hi: 'ऊपर दाएं 3D ऑर्ब से 4 AMOLED दृश्य बदलें और चेहरे, प्रतीक, जानवर व झंडे डेक से तुरंत सजाएं।',
    },
  },
];
