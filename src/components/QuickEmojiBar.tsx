import React from 'react';
import type { Language } from '../types';

const EMOJI_SYMBOL_DECK = [
  '👑',
  '⚡',
  '꧁',
  '꧂',
  '🌸',
  '✨',
  '⚔',
  '🦇',
  '❄',
  '💎',
  '🔥',
  '💀',
  '🎧',
  '🚀',
  '🔮',
  '💫',
  '🌟',
  '🐉',
  '❤️',
  '♛',
  '♔',
  '★',
  '🖤',
];

interface QuickEmojiBarProps {
  onInsert: (symbol: string) => void;
  lang?: Language;
}

export const QuickEmojiBar: React.FC<QuickEmojiBarProps> = ({ onInsert, lang = 'en' }) => {
  return (
    <div className="no-scrollbar mt-1.5 flex items-center gap-1 overflow-x-auto py-0.5">
      <span className="shrink-0 text-[11px] font-bold text-slate-500 dark:text-slate-400">
        {lang === 'en' ? '✨ Decor:' : '✨ सजावट:'}
      </span>
      {EMOJI_SYMBOL_DECK.map((sym, idx) => (
        <button
          key={idx}
          type="button"
          onClick={() => onInsert(sym)}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white/70 text-xs hover:border-orange-500 hover:bg-orange-500/10 active:scale-95 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
          title={lang === 'en' ? `Insert ${sym}` : `जोड़ें ${sym}`}
          aria-label={lang === 'en' ? `Insert symbol ${sym}` : `प्रतीक जोड़ें ${sym}`}
        >
          {sym}
        </button>
      ))}
    </div>
  );
};
