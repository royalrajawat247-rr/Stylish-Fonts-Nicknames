import React, { useState } from 'react';
import { ExternalLink, Globe, Mail, Trash2 } from 'lucide-react';
import {
  APP_VERSION,
  FAQ_ITEMS,
  INSTAGRAM_HANDLE,
  SUPPORT_EMAIL,
  URL_INSTAGRAM,
  URL_MAIN_WEBSITE,
  URL_TELEGRAM,
  URL_WHATSAPP_CHANNEL,
} from '../data/appSuite';
import type { Language } from '../types';

interface LegalDisclosureHubProps {
  lang: Language;
  favoritesCount: number;
  onClearFavorites: () => void;
  onOpenTicketDesk: () => void;
  onFeedback: () => void;
}

interface Icon3DProps {
  src: string;
  alt: string;
  borderClass: string;
}

const Studio3DIcon: React.FC<Icon3DProps> = ({ src, alt, borderClass }) => (
  <span
    className={`relative flex h-[36px] w-[36px] shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-black ${borderClass}`}
  >
    <img
      src={src}
      alt={alt}
      width={34}
      height={34}
      decoding="async"
      referrerPolicy="no-referrer"
      className="h-[34px] w-[34px] shrink-0 rounded-[11px] object-cover select-none"
    />
  </span>
);

export const LegalDisclosureHub: React.FC<LegalDisclosureHubProps> = ({
  lang,
  favoritesCount,
  onClearFavorites,
  onOpenTicketDesk,
  onFeedback,
}) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    onFeedback();
    setOpenId((curr) => (curr === id ? null : id));
  };

  const faqMeta = [
    {
      faq: FAQ_ITEMS[0],
      src: '/icons/faq-paste-3d.png',
      alt: 'Paste stylish fonts without keyboard',
      borderClass: 'border-teal-400/45 shadow-[0_0_12px_rgba(45,212,191,0.22)]',
    },
    {
      faq: FAQ_ITEMS[1],
      src: '/icons/faq-offline-3d.png',
      alt: 'Offline saved fonts storage',
      borderClass: 'border-purple-400/45 shadow-[0_0_12px_rgba(192,132,252,0.24)]',
    },
    {
      faq: FAQ_ITEMS[2],
      src: '/icons/faq-server-3d.png',
      alt: 'No server upload privacy shield',
      borderClass: 'border-orange-400/45 shadow-[0_0_12px_rgba(251,146,60,0.24)]',
    },
  ];

  const aboutLinks = [
    {
      id: 'website',
      label: lang === 'en' ? 'Website' : 'वेबसाइट',
      href: URL_MAIN_WEBSITE,
      testId: 'about-main-website-link',
      cls: 'border-violet-400/40 bg-violet-500/15 text-violet-200 hover:bg-violet-500/25',
      showGlobe: true,
    },
    {
      id: 'instagram',
      label: `Instagram (${INSTAGRAM_HANDLE})`,
      href: URL_INSTAGRAM,
      testId: 'about-instagram-link',
      cls: 'border-rose-400/35 bg-rose-500/12 text-rose-200 hover:bg-rose-500/22',
      showGlobe: false,
    },
    {
      id: 'telegram',
      label: 'Telegram (@rrtechlabs_official)',
      href: URL_TELEGRAM,
      testId: 'about-telegram-link',
      cls: 'border-sky-400/35 bg-sky-500/12 text-sky-200 hover:bg-sky-500/22',
      showGlobe: false,
    },
    {
      id: 'whatsapp',
      label: lang === 'en' ? 'WhatsApp Channel' : 'WhatsApp चैनल',
      href: URL_WHATSAPP_CHANNEL,
      testId: 'about-whatsapp-link',
      cls: 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200 hover:bg-emerald-500/22',
      showGlobe: false,
    },
  ];

  const renderRowHeader = (
    id: string,
    title: string,
    subtitle: string | undefined,
    iconSrc: string,
    iconAlt: string,
    borderClass: string,
    badge?: React.ReactNode
  ) => {
    const isOpen = openId === id;
    return (
      <button
        type="button"
        data-testid={`legal-row-${id}`}
        aria-expanded={isOpen}
        onClick={() => toggle(id)}
        className="flex min-h-[46px] w-full items-center justify-between gap-2.5 px-2.5 py-2 text-left transition-colors hover:bg-white/[0.03]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Studio3DIcon src={iconSrc} alt={iconAlt} borderClass={borderClass} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[12.5px] font-bold leading-snug text-white">
                {title}
              </span>
              {badge}
            </div>
            {subtitle && (
              <div className="truncate text-[10.5px] text-slate-400">{subtitle}</div>
            )}
          </div>
        </div>
        <span
          aria-hidden="true"
          className={`rr-chevron text-slate-300 ${isOpen ? 'rr-chevron-open' : ''}`}
        />
      </button>
    );
  };

  return (
    <section
      data-testid="settings-legal-hub"
      className="rr-glass-card rounded-2xl p-2.5 sm:p-3 space-y-2"
    >
      <div>
        <h2 className="font-display rr-theme-gradient-text text-[14px] font-extrabold leading-tight">
          {lang === 'en'
            ? 'Legal, Trust & Company Disclosure Hub'
            : 'लीगल, ट्रस्ट व कंपनी जानकारी हब'}
        </h2>
        <p className="mt-0.5 text-[10.5px] text-slate-400">
          {lang === 'en'
            ? 'Policies, safety controls, company links, and offline FAQs.'
            : 'नीतियाँ, डेटा सुरक्षा, कंपनी लिंक और ऑफलाइन प्रश्न।'}
        </p>
      </div>

      <div className="space-y-1.5">
        {/* 1. 100% On-Device Privacy Policy */}
        <div className="rounded-xl border border-white/12 bg-black/45">
          {renderRowHeader(
            'privacy',
            lang === 'en' ? '100% On-Device Privacy Policy' : '100% ऑन-डिवाइस गोपनीयता नीति',
            lang === 'en' ? 'Effective Date: December 29, 2026' : 'प्रभावी तिथि: 29 दिसंबर 2026',
            '/icons/legal-privacy-3d.png',
            'On-Device Privacy Policy',
            'border-emerald-400/45 shadow-[0_0_12px_rgba(52,211,153,0.22)]'
          )}
          {openId === 'privacy' && (
            <div className="space-y-1.5 border-t border-white/10 px-3 py-2 text-[11px] leading-relaxed text-slate-300">
              <p>
                {lang === 'en'
                  ? "Effective Date: December 29, 2026. Zero account or login required. Typed text, custom bio drafts, and saved favorites stay strictly inside your browser's localStorage on this phone."
                  : 'प्रभावी तिथि: 29 दिसंबर 2026। किसी अकाउंट या लॉगिन की ज़रूरत नहीं। आपका लिखा टेक्स्ट, कस्टम बायो ड्राफ्ट और सेव्ड पसंदीदा केवल इस फ़ोन के ब्राउज़र localStorage में सुरक्षित रहते हैं।'}
              </p>
              <p>
                {lang === 'en' ? 'Contact: ' : 'संपर्क: '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  onClick={(e) => e.stopPropagation()}
                  className="font-semibold text-emerald-300 underline-offset-2 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
              </p>
            </div>
          )}
        </div>

        {/* 2. Terms & Conditions */}
        <div className="rounded-xl border border-white/12 bg-black/45">
          {renderRowHeader(
            'terms',
            lang === 'en' ? 'Terms & Conditions' : 'नियम व शर्तें',
            lang === 'en' ? 'Free personal & creative use' : 'मुफ्त व्यक्तिगत व क्रिएटिव उपयोग',
            '/icons/legal-terms-3d.png',
            'Terms and Conditions',
            'border-sky-400/45 shadow-[0_0_12px_rgba(56,189,248,0.22)]'
          )}
          {openId === 'terms' && (
            <p className="border-t border-white/10 px-3 py-2 text-[11px] leading-relaxed text-slate-300">
              {lang === 'en'
                ? 'Free personal and creative Unicode font and nickname generator built by RR Tech Labs. Generated text can be copied freely for bios, captions, chats, and gaming names.'
                : 'RR Tech Labs द्वारा बनाया गया मुफ्त व्यक्तिगत और क्रिएटिव यूनिकोड फ़ॉन्ट व निकनेम जनरेटर। तैयार टेक्स्ट को बायो, कैप्शन, चैट और गेमिंग नामों के लिए आसानी से कॉपी किया जा सकता है।'}
            </p>
          )}
        </div>

        {/* 3. Disclaimer */}
        <div className="rounded-xl border border-white/12 bg-black/45">
          {renderRowHeader(
            'disclaimer',
            lang === 'en' ? 'Disclaimer' : 'अस्वीकरण (Disclaimer)',
            lang === 'en' ? 'Unicode compatibility & non-affiliation' : 'यूनिकोड सपोर्ट व स्वतंत्र ऐप सूचना',
            '/icons/legal-disclaimer-3d.png',
            'Disclaimer',
            'border-amber-400/45 shadow-[0_0_12px_rgba(251,146,60,0.24)]'
          )}
          {openId === 'disclaimer' && (
            <p className="border-t border-white/10 px-3 py-2 text-[11px] leading-relaxed text-slate-300">
              {lang === 'en'
                ? 'Styled text uses standard Unicode characters; exact appearance depends on each phone, OS, and app font engine. RR Tech Labs is independent and not affiliated with WhatsApp, Instagram, Free Fire, or BGMI.'
                : 'स्टाइलिश टेक्स्ट मानक यूनिकोड अक्षरों का उपयोग करता है; सटीक रूप हर फ़ोन, OS और ऐप फ़ॉन्ट इंजन पर निर्भर करता है। RR Tech Labs स्वतंत्र है और WhatsApp, Instagram, Free Fire या BGMI से संबद्ध नहीं है।'}
            </p>
          )}
        </div>

        {/* 4. Data Safety & Clear Favorites */}
        <div className="rounded-xl border border-white/12 bg-black/45">
          {renderRowHeader(
            'data-safety',
            lang === 'en' ? 'Data Safety & Clear Favorites' : 'डेटा सुरक्षा व पसंदीदा साफ करें',
            lang === 'en'
              ? `${favoritesCount} saved on this device`
              : `इस डिवाइस में ${favoritesCount} सेव्ड`,
            '/icons/legal-data-3d.png',
            'Data Safety and Clear Favorites',
            'border-pink-400/45 shadow-[0_0_12px_rgba(244,114,182,0.24)]'
          )}
          {openId === 'data-safety' && (
            <div className="space-y-2 border-t border-white/10 px-3 py-2 text-[11px] leading-relaxed text-slate-300">
              <p className="tabular-nums">
                {lang === 'en'
                  ? `Saved favorites on this device: ${favoritesCount}. All drafts and preferences stay strictly in your browser localStorage.`
                  : `इस डिवाइस पर सेव्ड पसंदीदा: ${favoritesCount}। सभी ड्राफ्ट और प्राथमिकताएं केवल आपके ब्राउज़र localStorage में रहती हैं।`}
              </p>
              <button
                type="button"
                data-testid="clear-favorites-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onClearFavorites();
                }}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-rose-500/40 bg-black/75 px-3 text-[11px] font-bold text-rose-300 transition-colors hover:border-rose-400 hover:bg-rose-500/15"
              >
                <Trash2 width={13} height={13} className="h-3.5 w-3.5" />
                <span>
                  {lang === 'en'
                    ? 'Clear Saved Favorites'
                    : 'सेव्ड पसंदीदा साफ करें'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* 5. About RR Tech Labs (+ v3.0 pill badge) */}
        <div className="rounded-xl border border-white/12 bg-black/45">
          {renderRowHeader(
            'about',
            lang === 'en' ? 'About RR Tech Labs' : 'RR Tech Labs के बारे में',
            lang === 'en' ? 'Official website & social links' : 'आधिकारिक वेबसाइट और सोशल लिंक',
            '/icons/legal-about-3d.png',
            'About RR Tech Labs',
            'border-violet-400/45 shadow-[0_0_12px_rgba(192,132,252,0.24)]',
            <span
              data-testid="about-version-badge"
              className="tabular-nums inline-flex items-center rounded-full border border-violet-400/45 bg-violet-500/20 px-1.5 py-0.5 text-[10px] font-bold leading-none text-violet-200"
            >
              {APP_VERSION}
            </span>
          )}
          {openId === 'about' && (
            <div className="space-y-2 border-t border-white/10 px-3 py-2 text-[11px] text-slate-300">
              <p className="leading-relaxed">
                {lang === 'en'
                  ? 'Built by RR Tech Labs — privacy-first offline utilities crafted for crisp speed on AMOLED mobile displays.'
                  : 'RR Tech Labs द्वारा निर्मित — AMOLED मोबाइल डिस्प्ले पर तेज़ और सुरक्षित ऑफलाइन टूल्स।'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {aboutLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={item.testId}
                    onClick={(e) => {
                      e.stopPropagation();
                      onFeedback();
                    }}
                    className={`inline-flex h-7 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold transition-colors ${item.cls}`}
                  >
                    {item.showGlobe && <Globe width={12} height={12} className="h-3 w-3" />}
                    <span>{item.label}</span>
                    <ExternalLink width={10} height={10} className="h-2.5 w-2.5 opacity-80" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 6. Direct Support & Bug Report */}
        <div className="rounded-xl border border-white/12 bg-black/45">
          {renderRowHeader(
            'direct-support',
            lang === 'en' ? 'Direct Support & Bug Report' : 'सीधा सपोर्ट व बग रिपोर्ट',
            SUPPORT_EMAIL,
            '/icons/legal-support-3d.png',
            'Direct Support and Bug Report',
            'border-cyan-400/45 shadow-[0_0_12px_rgba(56,189,248,0.24)]'
          )}
          {openId === 'direct-support' && (
            <div className="space-y-2 border-t border-white/10 px-3 py-2 text-[11px] text-slate-300">
              <p className="leading-relaxed">
                {lang === 'en'
                  ? 'Report a bug, request a symbol pack, or get help directly via email or our WhatsApp Channel.'
                  : 'बग रिपोर्ट करने, सिंबल पैक मांगने या सहायता के लिए सीधे ईमेल या हमारे WhatsApp चैनल से संपर्क करें।'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=Stylish%20Fonts%20Support`}
                  data-testid="legal-direct-mailto"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFeedback();
                  }}
                  className="inline-flex h-7 items-center gap-1 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-2.5 text-[11px] font-bold text-cyan-200 hover:bg-cyan-500/25"
                >
                  <Mail width={12} height={12} className="h-3 w-3" />
                  <span>{SUPPORT_EMAIL}</span>
                </a>
                <a
                  href={URL_WHATSAPP_CHANNEL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="legal-direct-whatsapp"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFeedback();
                  }}
                  className="inline-flex h-7 items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/25"
                >
                  <span>{lang === 'en' ? 'WhatsApp Channel' : 'WhatsApp चैनल'}</span>
                  <ExternalLink width={10} height={10} className="h-2.5 w-2.5 opacity-80" />
                </a>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFeedback();
                    onOpenTicketDesk();
                  }}
                  className="inline-flex h-7 items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25"
                >
                  <span>{lang === 'en' ? 'Open Ticket Form' : 'टिकट फॉर्म खोलें'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 7–9. FAQs (Teal, Purple, Orange 34px 3D Raster PNG Icons) */}
        {faqMeta.map(({ faq, src, alt, borderClass }) => (
          <div key={faq.id} className="rounded-xl border border-white/12 bg-black/45">
            {renderRowHeader(faq.id, faq.question[lang], undefined, src, alt, borderClass)}
            {openId === faq.id && (
              <p className="border-t border-white/10 px-3 py-2 text-[11px] leading-relaxed text-slate-300">
                {faq.answer[lang]}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
