import React, { useState } from 'react';
import { Download, Sparkles, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Language } from '../types';

interface PWAInstallBannerProps {
  lang: Language;
  onFeedback: () => void;
  onNotify: (msg: string) => void;
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({
  lang,
  onFeedback,
  onNotify,
}) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [installing, setInstalling] = useState(false);

  if (!isInstallable || isInstalled || dismissed) return null;

  const handleInstallClick = async () => {
    onFeedback();
    setInstalling(true);
    const success = await install();
    setInstalling(false);
    if (success) {
      onNotify(lang === 'en' ? 'App installed successfully!' : 'ऐप सफलतापूर्वक इंस्टॉल हो गया!');
    }
  };

  return (
    <aside
      aria-label="PWA Install Bar"
      data-testid="pwa-install-banner"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg overflow-hidden rounded-2xl border border-cyan-400/40 bg-black/92 p-3.5 shadow-[0_16px_48px_rgba(0,0,0,0.85),0_0_24px_rgba(56,189,248,0.25)] backdrop-blur-xl sm:bottom-6 sm:left-auto sm:right-6 sm:w-[400px]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/50 bg-black shadow-[0_0_16px_rgba(56,189,248,0.35)]">
            <img
              src="/icons/fontgen-futuristic-v5-192.png"
              alt="FontGen 3D Icon"
              width={44}
              height={44}
              decoding="async"
              className="h-full w-full object-cover select-none"
            />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-white">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
              <span className="truncate">
                {lang === 'en' ? 'Install Stylish Fonts & Nicknames' : 'Stylish Fonts & Nicknames इंस्टॉल करें'}
              </span>
            </div>
            <p className="mt-0.5 truncate text-[11px] text-slate-300">
              {lang === 'en'
                ? 'Instant 100% offline access & homescreen shortcut'
                : '100% ऑफ़लाइन एक्सेस और होमस्क्रीन शॉर्टकट'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            data-testid="banner-install-now-btn"
            onClick={handleInstallClick}
            disabled={installing}
            className="relative inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/60 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-orange-500/20 px-3.5 py-2 text-xs font-bold text-cyan-200 shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all hover:scale-[1.02] active:scale-[0.95]"
          >
            <Download className="h-3.5 w-3.5 text-cyan-400" />
            <span>{installing ? '...' : lang === 'en' ? 'Install Now' : 'इंस्टॉल करें'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onFeedback();
              setDismissed(true);
            }}
            aria-label="Close install banner"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
