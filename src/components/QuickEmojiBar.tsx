import React, { useState } from 'react';
import type { Language } from '../types';
import {
  EMOJI_CATEGORIES,
  getEmojisByCategory,
  type EmojiCategory,
} from '../utils/emojiDeck';

interface QuickEmojiBarProps {
  onInsert: (symbol: string) => void;
  lang?: Language;
}

export const QuickEmojiBar: React.FC<QuickEmojiBarProps> = ({
  onInsert,
  lang = 'en',
}) => {
  const [activeCategory, setActiveCategory] = useState<EmojiCategory>('symbols');

  const activeItems = getEmojisByCategory(activeCategory);

  return (
    <div
      data-testid="quick-emoji-deck"
      className="mt-2 space-y-1.5 rounded-xl border border-slate-200/80 bg-white/50 p-2 dark:border-white/10 dark:bg-black/30"
    >
      {/* Categorized Emoji Tabs */}
      <div
        role="tablist"
        aria-label={lang === 'en' ? 'Emoji and symbol categories' : 'इमोजी और प्रतीक श्रेणियां'}
        className="no-scrollbar flex items-center gap-1 overflow-x-auto pb-0.5"
      >
        <span className="shrink-0 text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1">
          {lang === 'en' ? '✨ Deck:' : '✨ डेक:'}
        </span>
        {EMOJI_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              role="tab"
              type="button"
              id={`emoji-tab-${cat.id}`}
              data-testid={`emoji-tab-${cat.id}`}
              aria-selected={isActive}
              aria-controls={`emoji-panel-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-lg px-2 text-[11px] font-bold whitespace-nowrap transition-all active:scale-95 ${
                isActive
                  ? 'border border-orange-500 bg-orange-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white/75 text-slate-700 hover:border-orange-400 dark:border-white/10 dark:bg-zinc-900/80 dark:text-slate-200'
              }`}
            >
              <span aria-hidden="true">{cat.icon}</span>
              <span>{cat.label[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Emoji Items Horizontal Deck */}
      <div
        id={`emoji-panel-${activeCategory}`}
        role="tabpanel"
        aria-labelledby={`emoji-tab-${activeCategory}`}
        className="no-scrollbar flex items-center gap-1 overflow-x-auto py-0.5"
      >
        {activeItems.map((sym, idx) => (
          <button
            key={`${activeCategory}-${sym}-${idx}`}
            type="button"
            data-testid={`emoji-item-${idx}`}
            onClick={() => onInsert(sym)}
            className={`flex h-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white/80 hover:border-orange-500 hover:bg-orange-500/10 active:scale-95 dark:border-white/10 dark:bg-zinc-900 dark:text-white transition-transform ${
              activeCategory === 'kaomoji'
                ? 'w-auto min-w-[28px] px-2 text-[11px] font-medium whitespace-nowrap'
                : 'w-7 text-xs'
            }`}
            title={lang === 'en' ? `Insert ${sym}` : `जोड़ें ${sym}`}
            aria-label={lang === 'en' ? `Insert symbol ${sym}` : `प्रतीक जोड़ें ${sym}`}
          >
            {sym}
          </button>
        ))}
      </div>
    </div>
  );
};
