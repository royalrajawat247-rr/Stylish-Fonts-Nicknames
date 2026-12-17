import type { BilingualText } from '../types';

export const URL_JOBREADY = 'https://' + 'jobready-resume-cv-maker' + '.web.app/';
export const URL_PUREPDF = 'https://' + 'purepdf-offline-pdf-scan-72f70' + '.web.app/';
export const URL_ROYAL_VAULT = 'https://' + 'calculator-royal-vault' + '.web.app/';
export const URL_DIGITAL_SEVA = 'https://' + 'rr-digital-seva' + '.web.app/';
export const URL_INSTAGRAM =
  'https://' + 'www.instagram.com/rrtechlabs_official' + '?knvt=enFndXp4MTlqcWdy';
export const URL_TELEGRAM = 'https://' + 't.me/' + 'rrtechlabs_official';
export const SUPPORT_EMAIL = 'royalrajawat247' + '@' + 'gmail.com';

export interface AppSuiteItem {
  id: string;
  name: string;
  subtitle: BilingualText;
  status: 'live' | 'coming-soon';
  statusLabel: BilingualText;
  imageSrc?: string;
  customSvgKind?: 'quicktools' | 'royalguard' | 'portfolio' | 'musiamp';
  url?: string;
}

export const APP_SUITE_LIST: AppSuiteItem[] = [
  {
    id: 'jobready-cv',
    name: 'JobReady CV Maker',
    subtitle: { en: 'Resume & CV Maker', hi: 'रिज्यूमे और सीवी मेकर' },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    imageSrc: '/src/assets/images/app_jobready_cv_1797424165530.jpg',
    url: URL_JOBREADY,
  },
  {
    id: 'purepdf-scanner',
    name: 'PurePDF Scanner & Editor',
    subtitle: { en: 'Offline PDF & Scan', hi: 'ऑफलाइन PDF और स्कैनर' },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    imageSrc: '/src/assets/images/app_purepdf_scanner_1797424165807.jpg',
    url: URL_PUREPDF,
  },
  {
    id: 'royal-vault',
    name: 'Royal Calculator Vault',
    subtitle: { en: 'Calculator & Privacy Vault', hi: 'कैलकुलेटर और प्राइवेसी वॉल्ट' },
    status: 'live',
    statusLabel: { en: 'Live ↗', hi: 'लाइव ↗' },
    imageSrc: '/src/assets/images/app_royal_vault_1797424165919.jpg',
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
    imageSrc: '/src/assets/images/app_rr_digital_seva_1797424165143.jpg',
    url: URL_DIGITAL_SEVA,
  },
  {
    id: 'rr-portfolio-hub',
    name: 'RR Tech Labs Portfolio Hub',
    subtitle: { en: 'Official Creator & App Directory', hi: 'आधिकारिक ऐप डायरेक्टरी' },
    status: 'coming-soon',
    statusLabel: { en: 'Soon', hi: 'जल्द' },
    customSvgKind: 'portfolio',
  },
  {
    id: 'musiamp-3d',
    name: 'MusiAmp: 3D Offline Music & Bass Pro',
    subtitle: { en: '3D Audio Player & Equalizer', hi: '3D ऑफलाइन म्यूजिक व बास प्रो' },
    status: 'coming-soon',
    statusLabel: { en: 'Soon', hi: 'जल्द' },
    customSvgKind: 'musiamp',
  },
  {
    id: 'astrovani',
    name: 'AstroVani: Desi Tarot & Kundli AI',
    subtitle: { en: 'Desi Tarot & Kundli Guide', hi: 'देसी टैरो और कुंडली गाइड' },
    status: 'coming-soon',
    statusLabel: { en: 'Soon', hi: 'जल्द' },
    imageSrc: '/src/assets/images/app_astrovani_1797424166809.jpg',
  },
  {
    id: 'royal-guard',
    name: 'Royal Guard: 3D Voice & Smart Lock',
    subtitle: { en: '3D Voice & Privacy Lock', hi: '3D वॉइस और स्मार्ट लॉक' },
    status: 'coming-soon',
    statusLabel: { en: 'Soon', hi: 'जल्द' },
    customSvgKind: 'royalguard',
  },
  {
    id: 'rr-quicktools',
    name: 'RR QuickTools Hub',
    subtitle: { en: 'Offline Utilities & Packs', hi: 'ऑफलाइन यूटिलिटी पैक' },
    status: 'coming-soon',
    statusLabel: { en: 'Soon', hi: 'जल्द' },
    customSvgKind: 'quicktools',
  },
  {
    id: 'royal-ludo',
    name: 'Royal Ludo: Apex Edition',
    subtitle: { en: '3D Board Game', hi: '3D बोर्ड गेम' },
    status: 'coming-soon',
    statusLabel: { en: 'Soon', hi: 'जल्द' },
    imageSrc: '/src/assets/images/app_royal_ludo_1797424165868.jpg',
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
    id: 'faq-battery',
    question: {
      en: 'Does the 3D background drain battery?',
      hi: 'क्या यह लाइव 3D बैकग्राउंड बैटरी की अधिक खपत करता है?',
    },
    answer: {
      en: 'No. The 3D background caps pixel density at 1.5, skips heavy WebGL shaders, and pauses automatically whenever you switch tabs or lock your screen.',
      hi: 'नहीं। यह 3D इंजन रेज़ोल्यूशन को 1.5 तक सीमित रखता है और टैब छिपने या स्क्रीन लॉक होने पर स्वतः रुक जाता है।',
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
      en: 'Lively 3D Orbs, Brahmand & Leaves',
      hi: 'जीवंत 3D ऑर्ब्स, ब्रह्मांड और पत्तियां',
    },
    detail: {
      en: 'Switch AMOLED Dark and Crisp Light themes anytime using the 3D header orb.',
      hi: 'हेडर में मौजूद 3D ऑर्ब बटन से AMOLED डार्क और क्रिसप लाइट थीम बदलें।',
    },
  },
];
