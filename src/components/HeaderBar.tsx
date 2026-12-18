import React from 'react';
import { THEME_SCENE_META } from './Font3DCanvas';
import type { Language, ThemeSceneId } from '../types';

interface HeaderBarProps {
  lang: Language;
  onToggleLang: () => void;
  scene: ThemeSceneId;
  onCycleScene: () => void;
  hasUnreadBadge: boolean;
  onOpenHub: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  lang,
  onToggleLang,
  scene,
  onCycleScene,
  hasUnreadBadge,
  onOpenHub,
}) => {
  const meta = THEME_SCENE_META[scene];
  const sceneTitle = meta.label[lang];

  return (
    <header className="sticky top-0 z-30 border-b border-purple-500/20 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:px-5">
        {/* Left: Merged Clickable Hub Button (3D Rounded-Square RR Badge + Permanently Pulsing 8px #FF6B00 Dot + Title & Subtitle) */}
        <button
          type="button"
          data-testid="header-hub-btn"
          onClick={onOpenHub}
          aria-label={
            lang === 'en' ? 'Open RR Tech Labs Hub' : 'RR Tech Labs हब खोलें'
          }
          className="group flex min-w-0 items-center gap-2.5 rounded-xl py-1 pr-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
        >
          <div className="rr-badge-3d-wrap shrink-0">
            <div
              className="rr-badge-3d relative flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300/80 bg-gradient-to-br from-amber-400 via-purple-600 to-amber-500 text-sm font-black tracking-tight text-white shadow-[0_4px_14px_rgba(168,85,247,0.5),inset_0_1px_1px_rgba(255,255,255,0.65)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1 top-0.5 h-3 rounded-t-lg bg-gradient-to-b from-white/45 to-transparent"
              />
              <span
                className="bg-gradient-to-b from-amber-100 via-amber-300 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
                style={{ transform: 'translateZ(8px)' }}
              >
                RR
              </span>
              {/* Permanently pulsing 8px #FF6B00 dot */}
              <span
                data-testid="rr-update-dot"
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -top-1 flex h-2 w-2 items-center justify-center"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF6B00] opacity-85" />
                <span className="rr-pulse-dot relative inline-flex h-2 w-2 rounded-full border border-black bg-[#FF6B00] shadow-[0_0_6px_#FF6B00]" />
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <h1
              style={{ letterSpacing: '-0.015em' }}
              className="font-display rr-theme-gradient-text whitespace-nowrap text-[13px] font-extrabold leading-tight sm:text-sm"
            >
              {lang === 'en' ? 'Stylish Fonts & Nicknames' : 'स्टाइलिश फ़ॉन्ट्स व निकनेम'}
            </h1>
            <p className="whitespace-nowrap text-[11px] font-semibold leading-tight text-amber-400">
              {lang === 'en' ? 'by RR Tech Labs' : 'RR Tech Labs द्वारा'}
            </p>
          </div>
        </button>

        {/* Right: EN / हिंदी pill + Compact Glossy Spherical Multi-Color 3D Orb (28px x 28px, zero numbers inside) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            data-testid="header-lang-btn"
            onClick={onToggleLang}
            aria-label={
              lang === 'en' ? 'Switch language to Hindi' : 'भाषा अंग्रेजी में बदलें'
            }
            className="inline-flex h-9 min-w-[68px] shrink-0 items-center justify-center rounded-full border border-white/15 bg-zinc-900/90 px-2.5 text-[11px] font-semibold text-slate-100 whitespace-nowrap transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:min-w-[76px] sm:px-3 sm:text-xs"
          >
            {lang === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}
          </button>

          <button
            type="button"
            onClick={onCycleScene}
            title={sceneTitle}
            aria-label={`${
              lang === 'en' ? 'Cycle 3D Theme Scene' : '3D थीम दृश्य बदलें'
            }: ${sceneTitle}`}
            data-testid="theme-orb-btn"
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-zinc-950 shadow-inner transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
          >
            <span
              aria-hidden="true"
              className="rr-orb-shimmer h-7 w-7 rounded-full shadow-md"
              style={{ width: 28, height: 28, background: meta.orbGradient }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-full bg-gradient-to-tr from-transparent via-transparent to-white/45"
            />
          </button>
        </div>
      </div>
    </header>
  );
};
