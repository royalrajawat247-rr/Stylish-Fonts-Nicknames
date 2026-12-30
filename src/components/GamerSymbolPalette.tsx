import React, { useMemo, useState } from 'react';
import { Delete, Space } from 'lucide-react';
import {
  appendGamerSymbol,
  filterGamerSymbols,
  GAMER_SYMBOL_CATEGORIES,
  removeLastGrapheme,
  type GamerSymbolCategory,
} from '../utils/gamerSymbols';
import type { Language } from '../types';

interface GamerSymbolPaletteProps {
  lang: Language;
  name: string;
  onChangeName: (next: string) => void;
  onFeedback: () => void;
}

export const GamerSymbolPalette: React.FC<GamerSymbolPaletteProps> = ({
  lang,
  name,
  onChangeName,
  onFeedback,
}) => {
  const [activeCategory, setActiveCategory] = useState<GamerSymbolCategory>('all');
  const [lastTappedId, setLastTappedId] = useState<string | null>(null);

  const visibleSymbols = useMemo(
    () => filterGamerSymbols(activeCategory),
    [activeCategory]
  );

  const handleAppendSymbol = (id: string, symbol: string) => {
    onFeedback();
    onChangeName(appendGamerSymbol(name, symbol));
    setLastTappedId(id);
    window.setTimeout(() => {
      setLastTappedId((prev) => (prev === id ? null : prev));
    }, 320);
  };

  return (
    <div
      data-testid="gamer-symbol-palette"
      className="rounded-xl border border-white/12 bg-black/45 p-2.5 space-y-2"
    >
      {/* Palette Header + Quick Space/Backspace Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-white">
            <span className="rr-theme-gradient-text">
              {lang === 'en' ? 'Elite Gamer Symbol Palette' : 'एलीट गेमर सिंबल पैलेट'}
            </span>
          </div>
          <p className="text-[10.5px] text-slate-400">
            {lang === 'en'
              ? 'Tap any symbol to append to your nickname instantly'
              : 'नाम में जोड़ने के लिए किसी भी सिंबल पर टैप करें'}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            data-testid="symbol-palette-space-btn"
            onClick={() => {
              onFeedback();
              onChangeName(appendGamerSymbol(name, ' '));
            }}
            aria-label={lang === 'en' ? 'Append space' : 'स्पेस जोड़ें'}
            className="inline-flex h-8 min-w-[44px] items-center justify-center gap-1 rounded-lg border border-white/15 bg-zinc-900/90 px-2.5 text-[11px] font-bold text-slate-200 transition-colors hover:border-cyan-400/60"
          >
            <Space width={13} height={13} className="h-3.5 w-3.5 text-cyan-300" />
            <span>{lang === 'en' ? 'Space' : 'स्पेस'}</span>
          </button>

          <button
            type="button"
            data-testid="symbol-palette-backspace-btn"
            disabled={!name}
            onClick={() => {
              onFeedback();
              onChangeName(removeLastGrapheme(name));
            }}
            aria-label={lang === 'en' ? 'Remove last symbol' : 'आखिरी सिंबल हटाएं'}
            className="inline-flex h-8 min-w-[44px] items-center justify-center gap-1 rounded-lg border border-white/15 bg-zinc-900/90 px-2.5 text-[11px] font-bold text-slate-200 transition-colors hover:border-orange-400/60 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Delete width={13} height={13} className="h-3.5 w-3.5 text-orange-300" />
            <span>{lang === 'en' ? 'Undo' : 'हटाएं'}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="group"
        aria-label={lang === 'en' ? 'Gamer symbol categories' : 'गेमर सिंबल श्रेणियां'}
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
      >
        {GAMER_SYMBOL_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              data-testid={`symbol-cat-${cat.id}`}
              aria-pressed={isActive}
              onClick={() => {
                onFeedback();
                setActiveCategory(cat.id);
              }}
              className={`h-8 shrink-0 rounded-lg border px-2.5 text-[11px] font-bold whitespace-nowrap transition-colors ${
                isActive
                  ? 'border-cyan-400 bg-cyan-500/20 text-white'
                  : 'border-white/12 bg-zinc-900/80 text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              {cat.label[lang]}
            </button>
          );
        })}
      </div>

      {/* Quick-Tap Symbol Grid (44x44px touch targets) */}
      <div
        data-testid="symbol-palette-grid"
        className="flex flex-wrap items-center gap-1.5"
      >
        {visibleSymbols.map((item) => {
          const active = lastTappedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-testid={`gamer-symbol-${item.id}`}
              onClick={() => handleAppendSymbol(item.id, item.symbol)}
              aria-label={
                lang === 'en'
                  ? `Append symbol ${item.symbol} (${item.label.en})`
                  : `सिंबल ${item.symbol} जोड़ें (${item.label.hi})`
              }
              title={item.label[lang]}
              className={`inline-flex h-11 min-w-[44px] items-center justify-center rounded-xl border px-2.5 text-base font-bold transition-transform active:scale-95 ${
                active
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.4)]'
                  : 'border-white/12 bg-zinc-950/90 text-white hover:border-cyan-400/65 hover:text-cyan-200'
              }`}
            >
              {item.symbol}
            </button>
          );
        })}
      </div>
    </div>
  );
};
