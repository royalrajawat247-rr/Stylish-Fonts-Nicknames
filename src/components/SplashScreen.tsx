import React, { useEffect, useState } from 'react';
import { INSTAGRAM_HANDLE } from '../data/appSuite';

export const SPLASH_HOLD_MS = 1200;
export const SPLASH_FADE_MS = 320;

const SPLASH_FEATURES = [
  '65+ Instant Unicode Font Styles',
  'BGMI • Free Fire • Gamer Nicknames',
  'Instagram Bio Line-Break Designer',
  '100% Offline • Zero Login Required',
] as const;

interface SplashScreenProps {
  onDone?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onDone }) => {
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const holdDuration = reduced ? 900 : SPLASH_HOLD_MS;
    const fadeDuration = reduced ? 120 : SPLASH_FADE_MS;

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, holdDuration);

    const doneTimer = window.setTimeout(() => {
      setMounted(false);
      onDone?.();
    }, holdDuration + fadeDuration);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onDone]);

  if (!mounted) return null;

  return (
    <div
      data-testid="app-splash-screen"
      role="dialog"
      aria-label="Stylish Fonts & Nicknames launch screen"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#000000] px-6 text-center transition-opacity duration-300 ease-out ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        paddingTop: 'max(28px, env(safe-area-inset-top, 0px))',
        paddingBottom: 'calc(24px + env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Top spacer to vertically center hero cleanly */}
      <div className="h-4 shrink-0" aria-hidden="true" />

      {/* Centerpiece: Borderless 3D Chrome-Crystal "Aa" Emblem + Title + Feature Box */}
      <div className="flex w-full max-w-[360px] flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="rr-splash-halo pointer-events-none absolute h-[180px] w-[180px] rounded-full blur-3xl sm:h-[210px] sm:w-[210px]"
          />
          <img
            src="/splash-emblem.png"
            alt="Stylish Fonts & Nicknames 3D Aa emblem"
            width={176}
            height={176}
            decoding="sync"
            referrerPolicy="no-referrer"
            data-testid="splash-emblem-img"
            className="rr-splash-emblem relative z-[1] h-[148px] w-[148px] object-contain select-none sm:h-[172px] sm:w-[172px]"
          />
        </div>

        <h1 className="font-display rr-social-gradient-text mt-3 text-[25px] font-extrabold leading-tight tracking-tight sm:text-[28px]">
          Stylish Fonts &amp; Nicknames
        </h1>
        <p className="mt-1 text-[13px] font-semibold tracking-wide text-slate-300 sm:text-[14px]">
          Unicode Font &amp; Bio Studio
        </p>

        {/* Compact Dark Smoked-Glass Feature Box */}
        <div
          data-testid="splash-feature-box"
          className="rr-splash-feature-card mt-5 w-full rounded-2xl px-4 py-3.5 text-left"
        >
          <ul className="space-y-2">
            {SPLASH_FEATURES.map((feat) => (
              <li
                key={feat}
                className="flex items-center gap-2.5 text-[12px] font-medium leading-snug text-slate-200 sm:text-[12.5px]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#C084FC] to-[#34D399] shadow-[0_0_8px_rgba(56,189,248,0.65)]"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Brand Footer pinned above safe-area-inset-bottom */}
      <footer className="flex shrink-0 flex-col items-center gap-0.5 pt-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
          POWERED BY
        </span>
        <span className="font-display rr-social-gradient-text text-[15px] font-extrabold tracking-[0.14em]">
          RR TECH LABS
        </span>
        <span className="text-[11px] font-medium text-slate-400">
          {INSTAGRAM_HANDLE}
        </span>
      </footer>
    </div>
  );
};
