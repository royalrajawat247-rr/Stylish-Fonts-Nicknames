import React, { useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MessageSquareWarning,
  RotateCcw,
} from 'lucide-react';
import {
  DEFAULT_GLOW_INTENSITY,
  formatGlowIntensityLabel,
  GLOW_INTENSITY_STEP,
  MAX_GLOW_INTENSITY,
  MIN_GLOW_INTENSITY,
} from '../utils/glowSettings';
import {
  APP_SUITE_LIST,
  LIVE_APP_COUNT,
  LIVE_APP_PILL_CLASS,
  SUPPORT_EMAIL,
} from '../data/appSuite';
import { AppSuiteIcon } from './BrandAndAppIcons';
import { OfficialSocialChannelsCard } from './OfficialSocialChannelsCard';
import { NeonBikeStuntsOverlay } from './NeonBikeStuntsOverlay';
import { LegalDisclosureHub } from './LegalDisclosureHub';
import { IssueReportModal } from './IssueReportModal';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Language } from '../types';

interface SuiteTabProps {
  lang: Language;
  favoritesCount: number;
  onClearFavorites: () => void;
  onToggleLang: () => void;
  hapticEnabled: boolean;
  onToggleHaptic: () => void;
  glowIntensity: number;
  onChangeGlowIntensity: (next: number) => void;
  onNotify: (msg: string) => void;
  onFeedback: () => void;
}

export const SuiteTab: React.FC<SuiteTabProps> = ({
  lang,
  favoritesCount,
  onClearFavorites,
  onToggleLang,
  hapticEnabled,
  onToggleHaptic,
  glowIntensity,
  onChangeGlowIntensity,
  onNotify,
  onFeedback,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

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
    <div data-testid="settings-sections-root" className="space-y-2.5">
      {/* Top Branded Hero Engine Card with 4 Non-Overlapping Neon Stunt Bikes behind z-[2] content */}
      <section
        data-testid="settings-engine-highlight"
        className="rr-glass-card relative overflow-hidden rounded-2xl p-2.5 sm:p-3"
      >
        <NeonBikeStuntsOverlay cardId="box-a-settings-hero" />
        <div className="relative z-[2]">
          <div className="flex items-start gap-2.5">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-purple-400/45 bg-black shadow-[0_0_16px_rgba(192,132,252,0.3)]">
              <img
                src="/icons/font-engine-3d.png"
                alt="Unicode Font Engine"
                width={40}
                height={40}
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover select-none"
              />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display rr-theme-gradient-text text-[14px] font-extrabold leading-tight">
                {lang === 'en'
                  ? 'Unicode Font Engine • by RR Tech Labs'
                  : 'यूनिकोड फ़ॉन्ट इंजन • RR Tech Labs द्वारा'}
              </h2>
              <p className="mt-0.5 text-[10.5px] sm:text-[11px] leading-snug text-slate-300">
                {lang === 'en'
                  ? 'Fast local Unicode typography studio built for WhatsApp, Instagram, YouTube, BGMI & Free Fire.'
                  : 'WhatsApp, Instagram, YouTube, BGMI और Free Fire के लिए तेज़ ऑफलाइन यूनिकोड स्टूडियो।'}
              </p>
            </div>
          </div>

          <div
            data-testid="settings-status-pills"
            className="mt-2.5 flex flex-wrap items-center gap-1.5"
          >
            {engineBadges.map((badge) => (
              <span
                key={badge.label}
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-bold ${badge.cls}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Sections 1, 2, 3: App Language, Share on WhatsApp, 1-Tap Install (+ compact Haptic toggle) */}
      <section
        data-testid="settings-app-controls"
        className="rr-glass-card rounded-2xl p-2.5 sm:p-3 space-y-2"
      >
        <h2 className="font-display rr-theme-gradient-text text-[14px] font-extrabold leading-tight">
          {lang === 'en' ? 'App Controls' : 'ऐप कंट्रोल्स'}
        </h2>

        {/* 1. App Language (EN / हिंदी) */}
        <div
          data-testid="settings-section-language"
          className="flex min-h-[44px] items-center justify-between gap-2.5 rounded-xl border border-white/15 bg-black/45 px-2.5 py-2"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sky-400/40 bg-black shadow-[0_0_12px_rgba(56,189,248,0.24)]">
              <img
                src="/icons/language-3d.png"
                alt="App Language"
                width={36}
                height={36}
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover select-none"
              />
            </span>
            <div className="min-w-0">
              <div className="truncate text-[12.5px] font-bold text-white">
                {lang === 'en' ? 'App Language' : 'ऐप की भाषा'}
              </div>
              <div className="truncate text-[10.5px] sm:text-[11px] text-slate-300">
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
            className="relative grid h-7 w-[104px] shrink-0 grid-cols-2 items-center rounded-full border border-white/15 bg-zinc-900 p-0.5 text-[11px] font-bold"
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

        {/* 2. Share on WhatsApp */}
        {(() => {
          const APP_URL = "https://" + "stylish-fonts-nicknames" + ".web.app/";
          const shareText =
            (lang === 'en'
              ? 'Stylish Fonts & Nickname Generator by RR Tech Labs — 67 Unicode bio fonts & FF/BGMI gamer symbols offline! '
              : 'RR Tech Labs का Stylish Fonts & Nickname Generator देखें — 67 स्टाइलिश फ़ॉन्ट व गेमर निकनेम ऑफलाइन! ') +
            APP_URL;
          const whatsappUrl = 'https://' + 'api.whatsapp.com/send?text=' + encodeURIComponent(shareText);

          return (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                onFeedback();
                try {
                  navigator.vibrate?.(12);
                } catch {}
                navigator.clipboard?.writeText(shareText).catch(() => {});
                onNotify(lang === 'en' ? 'Share message & link copied' : 'शेयर मैसेज और लिंक कॉपी हो गया');
              }}
              data-testid="whatsapp-share-btn"
              className="relative flex min-h-[46px] w-full items-center justify-between gap-2.5 overflow-hidden rounded-xl border border-emerald-400/45 bg-[#000000] px-3 py-2 text-left text-white shadow-[0_10px_28px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.15)] transition-all hover:border-emerald-400 active:scale-[0.95]"
              style={{
                backgroundImage: 'linear-gradient(rgba(12, 16, 26, 0.9), rgba(12, 16, 26, 0.9)), linear-gradient(135deg, #38BDF8, #C084FC, #FB923C, #34D399)',
                backgroundOrigin: 'border-box',
                backgroundClip: 'padding-box, border-box',
              }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-emerald-400/50 bg-black shadow-[0_0_12px_rgba(52,211,153,0.3)]">
                  <img
                    src="/icons/share-3d.png"
                    alt="Share on WhatsApp"
                    width={36}
                    height={36}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover select-none"
                  />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[12.5px] font-extrabold text-white">
                    {lang === 'en' ? 'Share on WhatsApp' : 'WhatsApp पर शेयर करें'}
                  </div>
                  <div className="truncate text-[10.5px] sm:text-[11px] text-slate-300">
                    {lang === 'en'
                      ? 'Send this free font studio to friends'
                      : 'दोस्तों को यह फ्री फ़ॉन्ट स्टूडियो भेजें'}
                  </div>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-emerald-400/50 bg-emerald-500/20 px-3.5 py-1 text-[11px] font-bold text-emerald-200 shadow-[0_0_10px_rgba(52,211,153,0.3)]">
                {lang === 'en' ? 'Share' : 'शेयर'}
              </span>
            </a>
          );
        })()}

        {/* 3. 1-Tap Install */}
        <button
          type="button"
          data-testid="pwa-install-btn"
          onClick={() => {
            onFeedback();
            try {
              navigator.vibrate?.(12);
            } catch {}
            handlePWAInstallClick();
          }}
          className="relative flex min-h-[46px] w-full items-center justify-between gap-2.5 overflow-hidden rounded-xl border border-orange-400/45 bg-[#000000] px-3 py-2 text-left text-white shadow-[0_10px_28px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.15)] transition-all hover:border-orange-400 active:scale-[0.95]"
          style={{
            backgroundImage: 'linear-gradient(rgba(12, 16, 26, 0.9), rgba(12, 16, 26, 0.9)), linear-gradient(135deg, #38BDF8, #C084FC, #FB923C, #34D399)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'padding-box, border-box',
          }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-orange-400/50 bg-black shadow-[0_0_12px_rgba(251,146,60,0.3)]">
              <img
                src="/icons/install-3d.png"
                alt="1-Tap Install"
                width={36}
                height={36}
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover select-none"
              />
            </span>
            <div className="min-w-0">
              <div className="truncate text-[12.5px] font-extrabold text-white">
                {isInstalled ? (lang === 'en' ? 'App Installed' : 'ऐप इंस्टॉल है') : (lang === 'en' ? '1-Tap Install' : '1-टैप ऐप इंस्टॉल')}
              </div>
              <div className="truncate text-[10.5px] sm:text-[11px] text-slate-300">
                {isInstalled
                  ? (lang === 'en' ? 'Running in standalone offline mode' : 'ऑफ़लाइन मोड में चल रहा है')
                  : (lang === 'en' ? 'Install app for instant offline access' : 'ऑफलाइन चलाने के लिए इंस्टॉल करें')}
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-orange-400/50 bg-orange-500/20 px-3.5 py-1 text-[11px] font-bold text-orange-200 shadow-[0_0_10px_rgba(251,146,60,0.3)]">
            {isInstalled ? (lang === 'en' ? 'Installed' : 'इंस्टॉल्ड') : (lang === 'en' ? 'Install' : 'इंस्टॉल')}
          </span>
        </button>

        {/* Compact Haptic Feedback Toggle */}
        <div className="flex min-h-[40px] items-center justify-between gap-2.5 rounded-xl border border-white/12 bg-black/40 px-2.5 py-1.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-400/40 bg-black shadow-[0_0_12px_rgba(251,146,60,0.22)]">
              <img
                src="/icons/haptic-3d.png"
                alt="Haptic Feedback"
                width={36}
                height={36}
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover select-none"
              />
            </span>
            <div className="min-w-0">
              <div className="truncate text-[12px] font-bold text-slate-100">
                {lang === 'en' ? 'Haptic Feedback' : 'हैप्टिक वाइब्रेशन'}
              </div>
              <div className="truncate text-[10.5px] text-slate-400">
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
            className={`relative h-5 w-10 shrink-0 rounded-full transition-colors ${
              hapticEnabled ? 'bg-orange-600' : 'bg-zinc-700'
            }`}
          >
            <span
              className={`block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                hapticEnabled ? 'translate-x-[22px]' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Compact Neon Glow Intensity Slider */}
        <div
          data-testid="settings-glow-slider-row"
          className="rounded-xl border border-white/12 bg-black/40 px-2.5 py-2 space-y-1.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/45 bg-black shadow-[0_0_12px_rgba(56,189,248,0.25)]">
                <img
                  src="/icons/glow-3d.png"
                  alt="Neon Glow Intensity"
                  width={36}
                  height={36}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover select-none"
                />
              </span>
              <div className="min-w-0">
                <label
                  htmlFor="neon-glow-slider"
                  className="block truncate text-[12px] font-bold text-slate-100"
                >
                  {lang === 'en' ? 'Neon Glow Intensity' : 'नियॉन ग्लो तीव्रता'}
                </label>
                <div className="truncate text-[10.5px] text-slate-400">
                  {lang === 'en'
                    ? 'Customize card hover gradient brightness'
                    : 'कार्ड होवर ग्रेडिएंट की चमक बदलें'}
                </div>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span
                data-testid="neon-glow-value"
                className="tabular-nums text-[11px] font-extrabold text-cyan-300"
              >
                {formatGlowIntensityLabel(glowIntensity)}
              </span>
              {glowIntensity !== DEFAULT_GLOW_INTENSITY && (
                <button
                  type="button"
                  data-testid="neon-glow-reset-btn"
                  onClick={() => {
                    onFeedback();
                    onChangeGlowIntensity(DEFAULT_GLOW_INTENSITY);
                  }}
                  aria-label={lang === 'en' ? 'Reset neon glow intensity' : 'ग्लो तीव्रता रीसेट करें'}
                  className="inline-flex h-6 items-center gap-1 rounded-md border border-white/15 bg-black/50 px-1.5 text-[10px] font-bold text-slate-200 hover:border-cyan-400"
                >
                  <RotateCcw width={10} height={10} className="h-2.5 w-2.5" />
                  <span>{lang === 'en' ? 'Reset' : 'रीसेट'}</span>
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="tabular-nums text-[10px] font-semibold text-slate-400">
              {MIN_GLOW_INTENSITY}%
            </span>
            <input
              id="neon-glow-slider"
              data-testid="neon-glow-slider"
              type="range"
              min={MIN_GLOW_INTENSITY}
              max={MAX_GLOW_INTENSITY}
              step={GLOW_INTENSITY_STEP}
              value={glowIntensity}
              onChange={(e) => onChangeGlowIntensity(Number(e.target.value))}
              className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-cyan-400"
            />
            <span className="tabular-nums text-[10px] font-semibold text-slate-400">
              {MAX_GLOW_INTENSITY}%
            </span>
          </div>
        </div>
      </section>

      {/* Section 4: Official Social Channels */}
      <OfficialSocialChannelsCard lang={lang} variant="settings" onFeedback={onFeedback} />

      {/* Section 5: RR Tech Labs App Suite (Crisp 38px Realistic 3D Logos) */}
      <section
        data-testid="settings-section-app-suite"
        className="rr-glass-card rounded-2xl p-2.5 sm:p-3 space-y-2"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display rr-theme-gradient-text text-[14px] font-extrabold leading-tight">
            {lang === 'en' ? 'RR Tech Labs App Suite' : 'RR Tech Labs ऐप सूट'}
          </h2>
          <span
            data-testid="app-suite-live-badge"
            className="tabular-nums inline-flex shrink-0 items-center rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[10.5px] font-bold text-emerald-300"
          >
            {LIVE_APP_COUNT} / {LIVE_APP_COUNT} Live
          </span>
        </div>

        <div data-testid="settings-appsuite-list" className="flex flex-col gap-2">
          {APP_SUITE_LIST.map((app) => {
            const isLive = app.status === 'live';
            return (
              <div
                key={app.id}
                className="flex w-full items-center justify-between gap-2.5 rounded-xl border border-white/15 bg-black/45 px-2.5 py-2"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <AppSuiteIcon item={app} size="md" />
                  <div className="min-w-0">
                    <div className="truncate text-[12.5px] font-bold text-white">
                      {app.name}
                    </div>
                    <div className="truncate text-[10.5px] sm:text-[11px] text-slate-300">
                      {app.subtitle[lang]}
                    </div>
                  </div>
                </div>

                {isLive && app.url ? (
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      onFeedback();
                    }}
                    aria-label={`${lang === 'en' ? 'Open' : 'खोलें'} ${app.name}`}
                    className={LIVE_APP_PILL_CLASS}
                  >
                    {app.statusLabel[lang]}
                  </a>
                ) : (
                  <span className="inline-flex h-7 shrink-0 items-center rounded-lg border border-white/10 bg-zinc-900 px-2.5 text-[10.5px] font-semibold text-slate-400">
                    {app.statusLabel[lang]}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 6: RR Tech Labs • 24/7 Support & Help Desk */}
      <section
        data-testid="settings-customer-support"
        className="rr-glass-card rounded-2xl p-2.5 sm:p-3 space-y-2"
      >
        {/* Header Row: Glowing 3D Amber-Gold Support Emblem + Title + Subtitle + Emerald Active Pill */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-200/45 bg-gradient-to-br from-amber-300 via-amber-500 to-orange-700 text-zinc-950 shadow-[0_4px_14px_rgba(245,158,11,0.35),inset_0_1px_2px_rgba(255,255,255,0.6)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0.5 top-0.5 h-[42%] rounded-t-lg bg-gradient-to-b from-white/45 to-transparent"
              />
              <Mail width={17} height={17} className="relative z-[1] h-[17px] w-[17px]" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display truncate text-[13.5px] font-extrabold leading-tight text-white">
                {lang === 'en'
                  ? 'RR Tech Labs • 24/7 Support'
                  : 'RR Tech Labs • 24/7 सपोर्ट'}
              </h2>
              <p className="truncate text-[10.5px] sm:text-[11px] font-medium text-amber-300/90">
                {lang === 'en' ? 'Help & Complaint Desk' : 'हेल्प व शिकायत डेस्क'}
              </p>
            </div>
          </div>
          <span
            data-testid="support-active-pill"
            className="inline-flex shrink-0 items-center rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-300"
          >
            {lang === 'en' ? 'Active' : 'सक्रिय'}
          </span>
        </div>

        {/* Smoked-Glass Email Strip with Copy Email + Send Email */}
        <div className="rounded-xl border border-white/12 bg-black/50 p-2 space-y-2">
          <p className="truncate px-1 text-[12px] font-semibold text-slate-100">
            {SUPPORT_EMAIL}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="copy-support-email-btn"
              onClick={handleCopyEmail}
              className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-zinc-900/85 px-2.5 text-[11px] font-bold text-white transition-colors hover:border-amber-400/60"
            >
              {copiedEmail ? (
                <Check width={13} height={13} className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy width={13} height={13} className="h-3.5 w-3.5 text-amber-400" />
              )}
              <span>{lang === 'en' ? 'Copy Email' : 'ईमेल कॉपी करें'}</span>
            </button>
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=Stylish%20Fonts%20Support`}
              onClick={(e) => {
                e.stopPropagation();
                onFeedback();
              }}
              data-testid="send-support-email-link"
              className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 px-2.5 text-[11px] font-bold text-white shadow-sm hover:brightness-105"
            >
              <Mail width={13} height={13} className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Send Email' : 'मेल भेजें'}</span>
            </a>
          </div>
        </div>

        {/* Compact Inline Instant Ticket Desk Row */}
        <div
          data-testid="support-ticket-row"
          className="flex min-h-[40px] items-center justify-between gap-2.5 rounded-xl border border-white/12 bg-black/45 px-2.5 py-1.5"
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-500/15 text-amber-300">
              <MessageSquareWarning width={13} height={13} className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-[12px] font-bold text-white">
                {lang === 'en' ? 'Instant Ticket Desk' : 'इंस्टेंट टिकट डेस्क'}
              </div>
              <div className="truncate text-[10.5px] text-slate-400">
                {lang === 'en' ? 'Save locally & send via email' : 'लोकली सेव करें व मेल भेजें'}
              </div>
            </div>
          </div>
          <button
            type="button"
            data-testid="report-issue-btn"
            onClick={() => {
              onFeedback();
              setTicketModalOpen(true);
            }}
            className="inline-flex h-7 shrink-0 items-center rounded-lg border border-amber-400/45 bg-amber-500/15 px-2.5 text-[11px] font-bold text-amber-200 transition-colors hover:bg-amber-500/25"
          >
            {lang === 'en' ? 'Report Issue' : 'रिपोर्ट करें'}
          </button>
        </div>
      </section>

      {/* Section 7: Legal, Trust & Company Disclosure Hub (Right Below Support) */}
      <LegalDisclosureHub
        lang={lang}
        favoritesCount={favoritesCount}
        onClearFavorites={onClearFavorites}
        onOpenTicketDesk={() => setTicketModalOpen(true)}
        onFeedback={onFeedback}
      />

      {/* In-App Dark Smoked-Glass Issue Report Modal */}
      <IssueReportModal
        open={ticketModalOpen}
        lang={lang}
        onClose={() => setTicketModalOpen(false)}
        onNotify={onNotify}
        onFeedback={onFeedback}
      />

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-2xl border border-purple-500/30 bg-zinc-950 p-4 shadow-2xl">
            <h3 className="font-display text-sm font-bold text-white">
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
              className="mt-3.5 h-10 w-full rounded-xl bg-orange-600 text-xs font-bold text-white hover:bg-orange-500"
            >
              {lang === 'en' ? 'Close' : 'बंद करें'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
