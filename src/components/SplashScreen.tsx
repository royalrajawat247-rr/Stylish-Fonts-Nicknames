import React, { useEffect, useState } from 'react';
import { INSTAGRAM_HANDLE } from '../data/appSuite';

export const SPLASH_HOLD_MS = 1600;
export const SPLASH_FADE_MS = 300;

const SPLASH_CYBER_SPECS = [
  '65+ Neural Unicode Type Engines',
  'BGMI • Free Fire • Pro Gamer Tags',
  'Bio Line-Break & Symbol Architect',
  '100% Offline • Zero Login Core',
] as const;

interface SplashScreenProps {
  onDone?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onDone }) => {
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Auto-pause animations if document is hidden or prefers-reduced-motion
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const isReducedMotion = mediaQuery?.matches ?? false;
    const holdDuration = isReducedMotion ? 900 : SPLASH_HOLD_MS;
    const fadeDuration = isReducedMotion ? 120 : SPLASH_FADE_MS;

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, holdDuration);

    const doneTimer = window.setTimeout(() => {
      setMounted(false);
      onDone?.();
    }, holdDuration + fadeDuration);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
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
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-between overflow-hidden bg-[#000000] px-6 text-center select-none transition-opacity duration-300 ease-out ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        paddingTop: 'max(28px, env(safe-area-inset-top, 0px))',
        paddingBottom: 'calc(24px + env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Subtle GPU-light Holographic Scanline Overlay */}
      <div
        aria-hidden="true"
        className="rr-splash-scanlines pointer-events-none absolute inset-0 z-0 opacity-40"
      />

      {/* Top spacer to vertically center hero cleanly */}
      <div className="h-4 shrink-0" aria-hidden="true" />

      {/* Centerpiece: Borderless 3D Cyber Emblem + Dual Plasma Rings + Title + Cyber Spec Box */}
      <div className="relative z-10 flex w-full max-w-[360px] flex-col items-center">
        <div className="relative flex items-center justify-center">
          {/* Outer glowing halo */}
          <div
            aria-hidden="true"
            className={`rr-splash-halo pointer-events-none absolute h-[180px] w-[180px] rounded-full blur-3xl sm:h-[200px] sm:w-[200px] ${
              isPaused ? 'animate-none' : ''
            }`}
          />
          {/* Depth plasma ring */}
          <div
            aria-hidden="true"
            className={`rr-splash-depth-ring pointer-events-none absolute h-[160px] w-[160px] rounded-full opacity-70 ${
              isPaused ? 'animate-none' : ''
            }`}
          />
          {/* 3D Cyber Prism Emblem (128px x 128px, zero square border box) */}
          <img
            src="/icons/fontgen-futuristic-v4-splash.png"
            alt="Stylish Fonts & Nicknames 3D Cyber Emblem"
            width={128}
            height={128}
            decoding="sync"
            referrerPolicy="no-referrer"
            data-testid="splash-emblem-img"
            className="rr-splash-emblem relative z-10 h-32 w-32 object-contain select-none drop-shadow-[0_0_24px_rgba(56,189,248,0.45)]"
          />
        </div>

        {/* Title in multi-color gradient text: STYLISH FONTS & NICKNAMES */}
        <h1 className="font-display rr-social-gradient-text mt-4 text-[23px] font-extrabold uppercase leading-tight tracking-wider sm:text-[25px]">
          STYLISH FONTS &amp; NICKNAMES
        </h1>

        {/* Smoked-Glass Cyber Spec Box */}
        <div
          data-testid="splash-feature-box"
          className="rr-splash-feature-card mt-5 w-full rounded-2xl px-4 py-3.5 text-left"
        >
          <ul className="space-y-2">
            {SPLASH_CYBER_SPECS.map((spec) => (
              <li
                key={spec}
                className="flex items-center gap-2.5 text-[12px] font-medium leading-snug text-slate-200 sm:text-[12.5px]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#C084FC] to-[#34D399] shadow-[0_0_8px_rgba(56,189,248,0.7)]"
                />
                <span className="font-mono text-[11.5px] tracking-tight sm:text-[12px]">
                  {spec}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Brand Footer pinned above safe-area-inset-bottom */}
      <footer className="relative z-10 flex shrink-0 flex-col items-center gap-0.5 pt-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400">
          ARCHITECTED BY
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
