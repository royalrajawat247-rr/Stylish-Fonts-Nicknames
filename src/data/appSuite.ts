import type { BilingualText } from '../types';

export const URL_JOBREADY = 'https://' + 'jobready-resume-cv-maker' + '.web.app/';
export const URL_PUREPDF = 'https://' + 'purepdf-offline-pdf-scan-72f70' + '.web.app/';
export const URL_ROYAL_VAULT = 'https://' + 'calculator-royal-vault' + '.web.app/';
export const URL_DIGITAL_SEVA = 'https://' + 'rr-digital-seva' + '.web.app/';
export const URL_BILLBOOK = 'https://' + 'billbook-gst-udhaar-khata' + '.web.app/';
export const URL_INSTAGRAM =
  'https://' + 'www.instagram.com/rrtechlabs_official' + '?knvt=enFndXp4MTlqcWdy';
export const URL_TELEGRAM = 'https://' + 't.me/' + 'rrtechlabs_official';
export const SUPPORT_EMAIL = 'royalrajawat247' + '@' + 'gmail.com';

export type AppSuiteIconKind =
  | 'jobready'
  | 'purepdf'
  | 'royalvault'
  | 'digitalseva'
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
    name: 'PurePDF Scanner',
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
      en: 'Every style uses universal Unicode characters instead of custom keyboard fonts. Just type your name, tap Copy, and long-press Paste inside WhatsApp chats, Instagram bios, YouTube comments, Free Fire, or BGMI.',
      hi: 'यहाँ सभी स्टाइल असली यूनिकोड अक्षरों से बनते हैं। बस अपना नाम लिखें, Copy दबाएं और बिना कोई अलग कीबोर्ड इंस्टॉल किए WhatsApp, Instagram बायो, YouTube या Free Fire / BGMI में सीधे Paste करें।',
    },
  },
  {
    id: 'faq-favorites',
    question: {
      en: 'Are my saved fonts and gamer nicknames stored offline?',
      hi: 'क्या मेरे सेव किए गए फ़ॉन्ट और निकनेम ऑफलाइन सुरक्षित रहते हैं?',
    },
    answer: {
      en: 'Yes. Unlimited free favorites are saved locally in your browser storage on this device, so you can copy, share on WhatsApp, or manage them anytime with zero login.',
      hi: 'हाँ। आपके अनलिमिटेड पसंदीदा फ़ॉन्ट और निकनेम बिना किसी लॉगिन के आपके डिवाइस में सेव रहते हैं, जिन्हें आप कभी भी कॉपी या WhatsApp पर शेयर कर सकते हैं।',
    },
  },
  {
    id: 'faq-privacy',
    question: {
      en: 'Is any text or nickname sent to a server?',
      hi: 'क्या मेरा लिखा हुआ टेक्स्ट या निकनेम किसी सर्वर पर भेजा जाता है?',
    },
    answer: {
      en: 'Never. Stylish Fonts & Nicknames runs 100% offline on your device. Your typed text and saved favorites never leave your browser.',
      hi: 'बिल्कुल नहीं। यह ऐप 100% ऑफलाइन आपके डिवाइस पर चलता है और आपका कोई भी टेक्स्ट या डेटा बाहर नहीं भेजा जाता।',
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
