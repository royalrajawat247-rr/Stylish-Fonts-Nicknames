import React, { useMemo, useState } from 'react';
import { Bookmark, ImageDown, Sparkles } from 'lucide-react';
import { CURATED_CLAN_TAGS, generateNicknames } from '../utils/nicknameGenerator';
import {
  GAMER_DECORATOR_PRESETS,
  wrapWithGamerDecorator,
} from '../utils/gamerDecorator';
import type { BadgeExportItem, Language, NicknameCategory, SavedFavoriteItem } from '../types';
import { QuickEmojiBar } from './QuickEmojiBar';
import { GamerSymbolPalette } from './GamerSymbolPalette';
import { CopyActionButton } from './CopyActionButton';

interface NicknamesTabProps {
  lang: Language;
  name: string;
  onChangeName: (next: string) => void;
  favorites: SavedFavoriteItem[];
  onCopyText: (value: string, label: string) => void;
  onToggleFavorite: (item: Omit<SavedFavoriteItem, 'id' | 'createdAt'>) => void;
  onExportPng: (items: BadgeExportItem[]) => void;
  onFeedback: () => void;
}

export const NicknamesTab: React.FC<NicknamesTabProps> = ({
  lang,
  name,
  onChangeName,
  favorites,
  onCopyText,
  onToggleFavorite,
  onExportPng,
  onFeedback,
}) => {
  const [category, setCategory] = useState<NicknameCategory>('all');
  const [clanTag, setClanTag] = useState<string>('');
  const [selectedDecoratorId, setSelectedDecoratorId] = useState<string>('wings');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [decoratedId, setDecoratedId] = useState<string | null>(null);

  const activePreset = useMemo(
    () =>
      GAMER_DECORATOR_PRESETS.find((p) => p.id === selectedDecoratorId) ||
      GAMER_DECORATOR_PRESETS[0],
    [selectedDecoratorId]
  );

  const nicknames = useMemo(
    () => generateNicknames(name, category, clanTag),
    [name, category, clanTag]
  );

  const savedSet = useMemo(() => new Set(favorites.map((f) => f.text)), [favorites]);

  const categories: Array<{ id: NicknameCategory; label: { en: string; hi: string } }> = [
    { id: 'all', label: { en: 'All', hi: 'सभी' } },
    { id: 'royal', label: { en: 'Royal', hi: 'रॉयल' } },
    { id: 'fire', label: { en: 'Fire', hi: 'फायर' } },
    { id: 'minimal', label: { en: 'Minimal', hi: 'मिनिमल' } },
    { id: 'cute', label: { en: 'Cute', hi: 'क्यूट' } },
  ];

  const handleCopy = (id: string, title: string, output: string) => {
    onCopyText(output, title);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  return (
    <div className="space-y-3">
      {/* Gamer & Bio Builder Controls */}
      <section className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-3">
        <div>
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            {lang === 'en'
              ? 'FF / BGMI & Instagram Nickname Builder'
              : 'FF / BGMI और इंस्टाग्राम निकनेम बिल्डर'}
          </h2>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            {lang === 'en'
              ? 'Combine your name with curated crowns, wings, swords, stars, fire, and clan tags.'
              : 'अपने नाम के साथ क्राउन, विंग्स, तलवार, स्टार, फायर और क्लैन टैग जोड़ें।'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <label
              htmlFor="nickname-name-input"
              className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {lang === 'en' ? 'Your Name or Handle' : 'आपका नाम या हैंडल'}
            </label>
            <input
              id="nickname-name-input"
              data-testid="nickname-name-input"
              type="text"
              value={name}
              onChange={(e) => onChangeName(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. Shadow, Arjun, Queen' : 'जैसे: Shadow, Arjun, Queen'}
              className="h-11 w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white dark:placeholder:text-slate-500"
            />
            <QuickEmojiBar lang={lang} onInsert={(sym) => onChangeName(name + sym)} />
          </div>

          <div className="sm:col-span-4">
            <label
              htmlFor="nickname-clan-input"
              className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {lang === 'en' ? 'Clan Tag (Optional)' : 'क्लैन टैग (वैकल्पिक)'}
            </label>
            <input
              id="nickname-clan-input"
              data-testid="nickname-clan-input"
              type="text"
              maxLength={8}
              value={clanTag}
              onChange={(e) => setClanTag(e.target.value)}
              placeholder="FF / OP / YT"
              className="h-11 w-full rounded-xl border border-slate-300 bg-white/80 px-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Quick Clan Tag Bar */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          <span className="shrink-0 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {lang === 'en' ? 'Clan:' : 'क्लैन:'}
          </span>
          {CURATED_CLAN_TAGS.map((tag) => {
            const label = tag === '' ? (lang === 'en' ? 'None' : 'कोई नहीं') : tag;
            const active = clanTag.toUpperCase() === tag;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  onFeedback();
                  setClanTag(tag);
                }}
                className={`h-8 shrink-0 rounded-lg border px-2.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-amber-500 bg-amber-500/20 text-amber-700 dark:text-amber-300'
                    : 'border-slate-200 bg-white/65 text-slate-700 hover:border-orange-400 dark:border-white/15 dark:bg-black/40 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Elite Gamer & Decorative Symbol Palette */}
        <GamerSymbolPalette
          lang={lang}
          name={name}
          onChangeName={onChangeName}
          onFeedback={onFeedback}
        />

        {/* Quick Gamer Decorator Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <Sparkles className="h-3 w-3 text-cyan-400" />
              {lang === 'en' ? 'Quick Gamer Decorator:' : 'क्विक गेमर डेकोरेटर:'}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">
              {lang === 'en' ? 'Tap to wrap name or cards' : 'नाम या कार्ड्स को रैप करें'}
            </span>
          </div>
          <div
            data-testid="gamer-decorator-bar"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {GAMER_DECORATOR_PRESETS.map((preset) => {
              const active = selectedDecoratorId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  data-testid={`decorator-chip-${preset.id}`}
                  onClick={() => {
                    onFeedback();
                    setSelectedDecoratorId(preset.id);
                    if (name.trim()) {
                      const wrapped = wrapWithGamerDecorator(name, preset.left, preset.right);
                      onChangeName(wrapped);
                    }
                  }}
                  title={`${preset.name[lang]}: ${preset.badge}`}
                  className={`h-8 shrink-0 rounded-lg border px-2.5 text-xs font-bold whitespace-nowrap transition-all ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                      : 'border-slate-200 bg-white/65 text-slate-700 hover:border-cyan-400/60 dark:border-white/15 dark:bg-black/40 dark:text-slate-300'
                  }`}
                >
                  <span className="font-mono">{preset.badge}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Pills (Interactive Filter Buttons) */}
        <div
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pt-0.5"
          role="group"
          aria-label={lang === 'en' ? 'Nickname style category' : 'निकनेम श्रेणी'}
        >
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                data-testid={`nick-cat-${cat.id}`}
                aria-pressed={active}
                onClick={() => {
                  onFeedback();
                  setCategory(cat.id);
                }}
                className={`h-9 shrink-0 rounded-full border px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-orange-500 bg-orange-600 text-white'
                    : 'border-slate-200 bg-white/65 text-slate-700 hover:border-orange-400 dark:border-white/15 dark:bg-black/40 dark:text-slate-200'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Nickname Results Grid */}
      <div
        data-testid="nicknames-grid"
        className="grid grid-cols-1 gap-2.5 md:grid-cols-2"
      >
        {nicknames.map((item) => {
          const isSaved = savedSet.has(item.output);
          const justCopied = copiedId === item.id;
          const justDecorated = decoratedId === item.id;
          return (
            <div
              key={item.id}
              data-testid={`nick-card-${item.id}`}
              className={`rr-result-card rr-glass-tile flex flex-col gap-2.5 rounded-xl p-3.5 ${
                justCopied ? 'rr-result-card-copied' : ''
              }`}
            >
              <div className="min-w-0 w-full">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span>{item.templateName}</span>
                  <span aria-hidden="true">•</span>
                  <span className="capitalize">{item.category}</span>
                </div>
                <div className="mt-1 min-w-0 w-full break-words text-base font-semibold leading-snug text-slate-900 dark:text-white">
                  {item.output}
                </div>
              </div>

              <div className="flex w-full items-center justify-end gap-2">
                {/* 1-Click Gamer Decorator Button */}
                <button
                  type="button"
                  data-testid={`decorate-nick-${item.id}`}
                  onClick={() => {
                    onFeedback();
                    const decorated = wrapWithGamerDecorator(
                      item.output,
                      activePreset.left,
                      activePreset.right
                    );
                    onCopyText(decorated, `${item.templateName} (${activePreset.badge})`);
                    setDecoratedId(item.id);
                    window.setTimeout(() => {
                      setDecoratedId((prev) => (prev === item.id ? null : prev));
                    }, 1500);
                  }}
                  aria-label={`${lang === 'en' ? 'Wrap with' : 'रैप करें'} ${activePreset.badge} & ${lang === 'en' ? 'copy' : 'कॉपी'}`}
                  title={`${lang === 'en' ? 'Wrap with' : 'रैप करें'} ${activePreset.badge} & ${lang === 'en' ? 'Copy' : 'कॉपी'}`}
                  className={`mr-auto inline-flex h-10 shrink-0 items-center gap-1 rounded-lg border px-2.5 text-xs font-bold whitespace-nowrap transition-all ${
                    justDecorated
                      ? 'border-cyan-400 bg-cyan-500/25 text-cyan-200 shadow-[0_0_10px_rgba(56,189,248,0.4)]'
                      : 'border-slate-200 bg-white/75 text-slate-700 hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-zinc-900 dark:text-cyan-300 dark:hover:bg-cyan-500/10'
                  }`}
                >
                  <Sparkles width={13} height={13} className={`h-3.5 w-3.5 shrink-0 ${justDecorated ? 'animate-spin' : ''}`} />
                  <span className="hidden font-mono text-[11px] sm:inline">{activePreset.badge}</span>
                  <span className="font-mono text-[11px] sm:hidden">{activePreset.id === 'wings' ? '꧁༺ ༻꧂' : activePreset.badge}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onFeedback();
                    onExportPng([
                      { id: item.id, label: item.templateName, output: item.output },
                    ]);
                  }}
                  aria-label={`${lang === 'en' ? 'Export PNG badge' : 'PNG बैज एक्सपोर्ट'} ${item.templateName}`}
                  title={lang === 'en' ? 'Export PNG Badge' : 'PNG बैज डाउनलोड'}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white/75 text-slate-600 hover:border-purple-400 hover:text-purple-600 dark:border-white/10 dark:bg-zinc-900 dark:text-slate-300 dark:hover:text-purple-300"
                >
                  <ImageDown width={16} height={16} className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  data-testid={`save-nick-${item.id}`}
                  onClick={() =>
                    onToggleFavorite({
                      kind: 'nickname',
                      label: item.templateName,
                      text: item.output,
                    })
                  }
                  aria-pressed={isSaved}
                  aria-label={
                    isSaved
                      ? `${lang === 'en' ? 'Remove' : 'हटाएं'} ${item.templateName}`
                      : `${lang === 'en' ? 'Save' : 'सेव'} ${item.templateName}`
                  }
                  className={`inline-flex h-10 shrink-0 items-center gap-1 rounded-lg border px-2.5 text-xs font-bold whitespace-nowrap transition-colors ${
                    isSaved
                      ? 'border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : 'border-slate-200 bg-white/75 text-slate-700 hover:border-orange-400 dark:border-white/10 dark:bg-zinc-900 dark:text-slate-200'
                  }`}
                >
                  <Bookmark width={14} height={14} className={`h-3.5 w-3.5 shrink-0 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? (lang === 'en' ? 'Saved' : 'सेव्ड') : lang === 'en' ? 'Save' : 'सेव'}</span>
                </button>

                <CopyActionButton
                  lang={lang}
                  copied={justCopied}
                  testId={`copy-nick-${item.id}`}
                  ariaLabel={`${lang === 'en' ? 'Copy' : 'कॉपी'} ${item.templateName}`}
                  onCopy={() => handleCopy(item.id, item.templateName, item.output)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
