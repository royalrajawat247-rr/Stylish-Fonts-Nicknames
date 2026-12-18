import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Languages,
  Mail,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  APP_SUITE_LIST,
  FAQ_ITEMS,
  SUPPORT_EMAIL,
  URL_INSTAGRAM,
  URL_TELEGRAM,
} from '../data/appSuite';
import { AppSuiteIcon, GlossyInstagramIcon, GlossyTelegramIcon } from './BrandAndAppIcons';
import { NeonBikeStuntsOverlay } from './NeonBikeStuntsOverlay';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Language } from '../types';

interface SuiteTabProps {
  lang: Language;
  onToggleLang: () => void;
  hapticEnabled: boolean;
  onToggleHaptic: () => void;
  onNotify: (msg: string) => void;
  onFeedback: () => void;
}

export const SuiteTab: React.FC<SuiteTabProps> = ({
  lang,
  onToggleLang,
  hapticEnabled,
  onToggleHaptic,
  onNotify,
  onFeedback,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showPrivacyText, setShowPrivacyText] = useState(false);
  const { isInstallable, isIOS, install } = usePWAInstall();

  const handleCopyEmail = async () => {
    onFeedback();
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      onNotify(lang === 'en' ? 'Support email copied' : 'सपोर्ट ईमेल कॉपी हो गया');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify(SUPPORT_EMAIL);
    }
  };

  const handlePWAInstallClick = async () => {
    onFeedback();
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    } else {
      onNotify(
        lang === 'en'
          ? 'Tip: Use browser menu -> Install App / Add to Home Screen'
          : 'सुझाव: ब्राउज़र मेनू से "Install App" या "Add to Home Screen" चुनें'
      );
    }
  };

  const engineBadges = [
    {
      label: lang === 'en' ? '65+ Styles' : '65+ स्टाइल्स',
      cls: 'border-purple-500/40 bg-purple-500/15 text-purple-300',
    },
    {
      label: lang === 'en' ? 'No Keyboard Needed' : 'बिना कीबोर्ड ऐप',
      cls: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300',
    },
    {
      label: lang === 'en' ? 'Unlimited Saves' : 'अनलिमिटेड सेव',
      cls: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
    },
    {
      label: lang === 'en' ? '100% Offline' : '100% ऑफलाइन',
      cls: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
    },
  ];

  return (
    <div className="space-y-3.5">
      {/* Box A: Top Branded Hero Engine Card with 4 Non-Overlapping Neon Stunt Bikes behind z-[2] content */}
      <section
        data-testid="settings-engine-highlight"
        className="rr-glass-card relative overflow-hidden rounded-2xl p-3 sm:p-4"
      >
        <NeonBikeStuntsOverlay cardId="box-a-settings-hero" />
        <div className="relative z-[2]">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/40 bg-gradient-to-br from-purple-600 via-fuchsia-600 to-orange-500 text-white shadow-md">
              <Sparkles width={20} height={20} className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-display rr-theme-gradient-text text-sm font-extrabold">
                {lang === 'en'
                  ? 'Unicode Font Engine • by RR Tech Labs'
                  : 'यूनिकोड फ़ॉन्ट इंजन • RR Tech Labs द्वारा'}
              </h2>
              <p className="mt-0.5 text-xs text-slate-300">
                {lang === 'en'
                  ? 'Fast local Unicode typography studio built for WhatsApp, Instagram, YouTube, BGMI & Free Fire.'
                  : 'WhatsApp, Instagram, YouTube, BGMI और Free Fire के लिए तेज़ ऑफलाइन यूनिकोड स्टूडियो।'}
              </p>
            </div>
          </div>

          <div
            data-testid="settings-status-pills"
            className="mt-3 flex flex-wrap items-center gap-1.5"
          >
            {engineBadges.map((badge) => (
              <span
                key={badge.label}
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold ${badge.cls}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* App Controls Card (Exact Slim Order) */}
      <section className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-2">
        <h2 className="font-display rr-theme-gradient-text text-sm font-extrabold">
          {lang === 'en' ? 'App Controls' : 'ऐप कंट्रोल्स'}
        </h2>

        {/* 1. Haptic Feedback Toggle */}
        <div className="flex min-h-[46px] items-center justify-between gap-3 rounded-lg border border-white/15 bg-black/45 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/15 text-orange-400">
              <Smartphone width={16} height={16} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-white">
                {lang === 'en' ? 'Haptic Feedback' : 'हैप्टिक वाइब्रेशन फीडबैक'}
              </div>
              <div className="truncate text-[11px] text-slate-300">
                {lang === 'en' ? 'Subtle tap vibration on copy' : 'कॉपी करने पर हल्का वाइब्रेशन'}
              </div>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={hapticEnabled}
            aria-label={lang === 'en' ? 'Toggle Haptic Feedback' : 'हैप्टिक फीडबैक बदलें'}
            onClick={onToggleHaptic}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              hapticEnabled ? 'bg-orange-600' : 'bg-zinc-700'
            }`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                hapticEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* 2. Synced Sliding EN / हिंदी Switch */}
        <div className="flex min-h-[46px] items-center justify-between gap-3 rounded-lg border border-white/15 bg-black/45 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/15 text-sky-400">
              <Languages width={16} height={16} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-white">
                {lang === 'en' ? 'App Language' : 'ऐप की भाषा'}
              </div>
              <div className="truncate text-[11px] text-slate-300">
                {lang === 'en' ? 'Instant EN / हिंदी switch' : 'तुरंत EN / हिंदी बदलाव'}
              </div>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            data-testid="settings-lang-sliding-switch"
            aria-checked={lang === 'hi'}
            aria-label={lang === 'en' ? 'Switch language between EN and हिंदी' : 'EN / हिंदी भाषा बदलें'}
            onClick={() => {
              onFeedback();
              onToggleLang();
            }}
            className="relative grid h-8 w-28 shrink-0 grid-cols-2 items-center rounded-full border border-white/15 bg-zinc-900 p-0.5 text-[11px] font-bold"
          >
            <span
              aria-hidden="true"
              className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-full bg-gradient-to-r from-orange-500 to-purple-600 shadow transition-transform duration-200 ${
                lang === 'hi' ? 'translate-x-[calc(100%+2px)]' : 'translate-x-0'
              }`}
            />
            <span
              className={`relative z-10 text-center transition-colors ${
                lang === 'en' ? 'text-white' : 'text-slate-400'
              }`}
            >
              EN
            </span>
            <span
              className={`relative z-10 text-center transition-colors ${
                lang === 'hi' ? 'text-white' : 'text-slate-400'
              }`}
            >
              हिंदी
            </span>
          </button>
        </div>

        {/* 3. Share on WhatsApp */}
        <a
          href={
            'https://' +
            'api.whatsapp.com/send?text=' +
            encodeURIComponent(
              lang === 'en'
                ? 'Stylish Fonts & Nickname Generator by RR Tech Labs — 67 Unicode bio fonts & FF/BGMI gamer symbols offline!'
                : 'RR Tech Labs का Stylish Fonts & Nickname Generator देखें — 67 स्टाइलिश फ़ॉन्ट व गेमर निकनेम ऑफलाइन!'
            )
          }
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            onFeedback();
            const msg =
              lang === 'en'
                ? 'Stylish Fonts & Nickname Generator by RR Tech Labs'
                : 'Stylish Fonts & Nicknames';
            navigator.clipboard?.writeText(msg).catch(() => {});
            onNotify(lang === 'en' ? 'Share message copied' : 'शेयर मैसेज कॉपी हो गया');
          }}
          data-testid="whatsapp-share-btn"
          className="rr-3d-pill-btn flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-white shadow-md transition-all active:translate-y-[1px]"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/30 bg-white/20 text-white">
              <Share2 width={16} height={16} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-white">
                {lang === 'en' ? 'Share on WhatsApp' : 'WhatsApp पर शेयर करें'}
              </div>
              <div className="truncate text-[11px] text-orange-100">
                {lang === 'en'
                  ? 'Send this free font studio to friends'
                  : 'दोस्तों को यह फ्री फ़ॉन्ट स्टूडियो भेजें'}
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded-lg bg-white/20 px-2.5 py-1 text-xs font-bold text-white">
            {lang === 'en' ? 'Share' : 'शेयर'}
          </span>
        </a>

        {/* 4. Clickable 1-Tap Install Button (beforeinstallprompt + tip toast) */}
        <button
          type="button"
          data-testid="pwa-install-btn"
          onClick={handlePWAInstallClick}
          className="rr-3d-pill-btn flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-white shadow-md transition-all active:translate-y-[1px]"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/30 bg-white/20 text-white">
              <Download width={16} height={16} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-bold text-white">
                {lang === 'en' ? '1-Tap Install' : '1-टैप ऐप इंस्टॉल'}
              </div>
              <div className="truncate text-[11px] text-orange-100">
                {lang === 'en' ? 'Install app for instant offline access' : 'ऑफलाइन चलाने के लिए इंस्टॉल करें'}
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded-lg bg-white/20 px-2.5 py-1 text-xs font-bold text-white">
            {lang === 'en' ? 'Install' : 'इंस्टॉल'}
          </span>
        </button>

        {/* 5. Expandable 100% On-Device Privacy Policy (Plain 10px CSS Chevron) */}
        <div className="rounded-lg border border-white/15 bg-black/45">
          <button
            type="button"
            aria-expanded={showPrivacyText}
            onClick={() => {
              onFeedback();
              setShowPrivacyText((v) => !v);
            }}
            className="flex min-h-[46px] w-full items-center justify-between gap-3 px-3 py-2 text-left"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-teal-500/30 bg-teal-500/15 text-teal-400">
                <ShieldCheck width={16} height={16} className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-white">
                  {lang === 'en'
                    ? '100% On-Device Privacy Policy'
                    : '100% ऑन-डिवाइस गोपनीयता नीति'}
                </div>
                <div className="truncate text-[11px] text-slate-300">
                  {lang === 'en'
                    ? 'Zero tracking · Local browser storage only'
                    : 'शून्य ट्रैकिंग · केवल स्थानीय स्टोरेज'}
                </div>
              </div>
            </div>
            <span
              aria-hidden="true"
              className={`rr-chevron text-slate-300 ${
                showPrivacyText ? 'rr-chevron-open' : ''
              }`}
            />
          </button>
          {showPrivacyText && (
            <p className="border-t border-white/10 px-3 py-2.5 text-xs leading-relaxed text-slate-300">
              {lang === 'en'
                ? 'Stylish Fonts & Nickname Generator runs 100% offline in your browser. Typed text, generated nicknames, and saved favorites stay exclusively in your localStorage and never leave your device.'
                : 'यह ऐप 100% ऑफलाइन आपके ब्राउज़र में चलता है। आपका टेक्स्ट और सेव किए गए निकनेम केवल आपके डिवाइस में रहते हैं और कभी बाहर नहीं भेजे जाते।'}
            </p>
          )}
        </div>

        {/* 6. FAQs (Plain 10px CSS Chevrons) */}
        <div className="pt-1.5">
          <h3 className="mb-1.5 text-xs font-bold text-slate-200">
            {lang === 'en' ? 'FAQs' : 'अक्सर पूछे जाने वाले प्रश्न (FAQ)'}
          </h3>
          <div className="space-y-1.5">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-lg border border-white/15 bg-black/45"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      onFeedback();
                      setOpenFaqId(isOpen ? null : faq.id);
                    }}
                    className="flex min-h-[46px] w-full items-center justify-between gap-3 px-3 py-2 text-left text-xs font-bold text-white"
                  >
                    <span className="leading-snug">{faq.question[lang]}</span>
                    <span
                      aria-hidden="true"
                      className={`rr-chevron text-slate-300 ${
                        isOpen ? 'rr-chevron-open' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="border-t border-white/10 px-3 py-2.5 text-xs leading-relaxed text-slate-300">
                      {faq.answer[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Social Channels Card */}
      <section className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-2.5">
        <h2 className="font-display rr-theme-gradient-text text-sm font-extrabold">
          {lang === 'en' ? 'Official Social Channels' : 'आधिकारिक सोशल चैनल्स'}
        </h2>

        <div data-testid="settings-socials-list" className="flex flex-col gap-2">
          <div className="flex min-h-[54px] w-full items-center justify-between gap-3 rounded-lg border border-white/15 bg-black/45 px-3 py-2">
            <div className="flex min-w-0 items-center gap-3">
              <GlossyInstagramIcon size="lg" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white">Instagram</div>
                <div className="truncate text-[11px] text-slate-300">
                  @rrtechlabs_official
                </div>
              </div>
            </div>
            <a
              href={URL_INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onFeedback}
              className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-pink-600 to-orange-500 px-3.5 text-xs font-bold text-white shadow-sm hover:brightness-105"
            >
              {lang === 'en' ? 'Follow' : 'फ़ॉलो'}
            </a>
          </div>

          <div className="flex min-h-[54px] w-full items-center justify-between gap-3 rounded-lg border border-white/15 bg-black/45 px-3 py-2">
            <div className="flex min-w-0 items-center gap-3">
              <GlossyTelegramIcon size="lg" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white">
                  {lang === 'en' ? 'Telegram' : 'टेलीग्राम'}
                </div>
                <div className="truncate text-[11px] text-slate-300">
                  {lang === 'en' ? 'RR Free Tech & AI Tools' : 'RR फ्री टेक और AI टूल्स'}
                </div>
              </div>
            </div>
            <a
              href={URL_TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onFeedback}
              className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg bg-sky-600 px-3.5 text-xs font-bold text-white shadow-sm hover:bg-sky-500"
            >
              {lang === 'en' ? 'Join' : 'जॉइन'}
            </a>
          </div>
        </div>
      </section>

      {/* RR Tech Labs App Suite ("6 / 6 Live" badge + Crisp 44x44 Inline 3D Icons) */}
      <section className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display rr-theme-gradient-text text-sm font-extrabold">
            {lang === 'en' ? 'RR Tech Labs App Suite' : 'RR Tech Labs ऐप सूट'}
          </h2>
          <span
            data-testid="app-suite-live-badge"
            className="tabular-nums inline-flex shrink-0 items-center rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300"
          >
            6 / 6 Live
          </span>
        </div>

        <div data-testid="settings-appsuite-list" className="flex flex-col gap-2">
          {APP_SUITE_LIST.map((app) => {
            const isLive = app.status === 'live';
            return (
              <div
                key={app.id}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/45 px-3 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <AppSuiteIcon item={app} size="lg" />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-white">
                      {app.name}
                    </div>
                    <div className="truncate text-[11px] text-slate-300">
                      {app.subtitle[lang]}
                    </div>
                  </div>
                </div>

                {isLive && app.url ? (
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onFeedback}
                    aria-label={`${lang === 'en' ? 'Open' : 'खोलें'} ${app.name}`}
                    className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25"
                  >
                    {app.statusLabel[lang]}
                  </a>
                ) : (
                  <span className="inline-flex h-7 shrink-0 items-center rounded-lg border border-white/10 bg-zinc-900 px-2.5 text-[11px] font-semibold text-slate-400">
                    {app.statusLabel[lang]}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Dedicated 3-Row 24/7 Support Card */}
      <section
        data-testid="settings-customer-support"
        className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-2"
      >
        {/* Row 1: Title + Green "Active" Pill */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/15 text-amber-400">
              <Mail width={16} height={16} className="h-4 w-4" />
            </span>
            <h2 className="font-display truncate text-sm font-bold text-white">
              {lang === 'en'
                ? 'RR Tech Labs • 24/7 Support'
                : 'RR Tech Labs • 24/7 सपोर्ट'}
            </h2>
          </div>
          <span
            data-testid="support-active-pill"
            className="inline-flex shrink-0 items-center rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300"
          >
            {lang === 'en' ? 'Active' : 'सक्रिय'}
          </span>
        </div>

        {/* Row 2: Single-line email */}
        <p className="truncate rounded-lg border border-white/10 bg-black/45 px-3 py-2 text-xs font-medium text-slate-200">
          {SUPPORT_EMAIL}
        </p>

        {/* Row 3: Copy Email + Send Email */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-testid="copy-support-email-btn"
            onClick={handleCopyEmail}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-black/55 px-3 text-xs font-bold text-white hover:border-orange-500"
          >
            {copiedEmail ? (
              <Check width={14} height={14} className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy width={14} height={14} className="h-3.5 w-3.5 text-orange-400" />
            )}
            <span>{lang === 'en' ? 'Copy Email' : 'ईमेल कॉपी करें'}</span>
          </button>
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=Stylish%20Fonts%20Support`}
            onClick={onFeedback}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-orange-600 px-3 text-xs font-bold text-white hover:bg-orange-500"
          >
            <Mail width={14} height={14} className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Send Email' : 'मेल भेजें'}</span>
          </a>
        </div>
      </section>

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-2xl border border-purple-500/30 bg-zinc-950 p-5 shadow-2xl">
            <h3 className="font-display text-base font-bold text-white">
              {lang === 'en' ? 'Install on iPhone / iPad' : 'iPhone / iPad पर इंस्टॉल करें'}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {lang === 'en'
                ? '1. Tap the Share button in Safari toolbar. 2. Scroll down and tap Add to Home Screen.'
                : '1. Safari में Share बटन दबाएं। 2. नीचे स्क्रॉल करके Add to Home Screen चुनें।'}
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 h-11 w-full rounded-xl bg-orange-600 text-xs font-bold text-white hover:bg-orange-500"
            >
              {lang === 'en' ? 'Close' : 'बंद करें'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
