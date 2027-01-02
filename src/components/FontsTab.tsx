import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Bookmark, Check, Eraser, ImageDown, Layers, RotateCcw, Search, X } from 'lucide-react';
import { generateStyledFonts, TOTAL_FONT_STYLE_COUNT } from '../utils/unicodeFonts';
import { applyTrendingPhrase, TRENDING_PHRASE_PRESETS } from '../utils/trendingPhrases';
import { computeTextMetrics, INSTAGRAM_BIO_CHAR_LIMIT } from '../utils/textMetrics';
import type { BadgeExportItem, FontCategory, Language, SavedFavoriteItem } from '../types';
import { QuickEmojiBar } from './QuickEmojiBar';
import { SportMotorcycleOverlay } from './SportMotorcycleOverlay';
import { SteppedFeatureCards } from './SteppedFeatureCards';
import { CopyActionButton } from './CopyActionButton';

export const MIN_OUTPUT_FONT_SIZE = 13;
export const MAX_OUTPUT_FONT_SIZE = 28;
export const DEFAULT_OUTPUT_FONT_SIZE = 16;

const FONT_SIZE_CLASS_MAP: Record<number, string> = {
  13: 'text-[13px]',
  14: 'text-[14px]',
  15: 'text-[15px]',
  16: 'text-[16px]',
  17: 'text-[17px]',
  18: 'text-[18px]',
  19: 'text-[19px]',
  20: 'text-[20px]',
  21: 'text-[21px]',
  22: 'text-[22px]',
  23: 'text-[23px]',
  24: 'text-[24px]',
  25: 'text-[25px]',
  26: 'text-[26px]',
  27: 'text-[27px]',
  28: 'text-[28px]',
};

interface FontsTabProps {
  lang: Language;
  text: string;
  onChangeText: (next: string) => void;
  outputFontSize: number;
  onChangeOutputFontSize: (nextSize: number) => void;
  favorites: SavedFavoriteItem[];
  onCopyText: (value: string, label: string) => void;
  onToggleFavorite: (item: Omit<SavedFavoriteItem, 'id' | 'createdAt'>) => void;
  onExportPng: (items: BadgeExportItem[]) => void;
  onOpenNicknames: () => void;
  onFeedback: () => void;
}

export const FontsTab: React.FC<FontsTabProps> = ({
  lang,
  text,
  onChangeText,
  outputFontSize,
  onChangeOutputFontSize,
  favorites,
  onCopyText,
  onToggleFavorite,
  onExportPng,
  onOpenNicknames,
  onFeedback,
}) => {
  const [category, setCategory] = useState<FontCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectMode, setSelectMode] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const prevTextRef = useRef(text);
  const [revealWave, setRevealWave] = useState<number>(0);

  useEffect(() => {
    if (prevTextRef.current !== text) {
      prevTextRef.current = text;
      setRevealWave((w) => w + 1);
    }
  }, [text]);

  const styles = useMemo(() => generateStyledFonts(text, category), [text, category]);

  const filteredStyles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return styles;
    return styles.filter((s) => {
      const matchName = s.name.toLowerCase().includes(q);
      const matchCategory = s.category.toLowerCase().includes(q);
      const matchId = s.id.toLowerCase().includes(q);
      const isScript =
        (q === 'script' || q === 'cursive') &&
        (s.category === 'script-gothic' ||
          s.name.toLowerCase().includes('script') ||
          s.name.toLowerCase().includes('cursive'));
      const isGothic =
        (q === 'gothic' || q === 'fraktur') &&
        (s.category === 'script-gothic' ||
          s.name.toLowerCase().includes('gothic') ||
          s.name.toLowerCase().includes('fraktur'));
      const isSerif =
        q === 'serif' &&
        (s.category === 'serif-sans' || s.name.toLowerCase().includes('serif'));
      const isSans =
        q === 'sans' &&
        (s.category === 'serif-sans' || s.name.toLowerCase().includes('sans'));
      const isBubble =
        q === 'bubble' &&
        (s.category === 'boxed-bubble' || s.name.toLowerCase().includes('bubble'));
      const isBoxed =
        (q === 'box' || q === 'boxed' || q === 'square') &&
        (s.category === 'boxed-bubble' ||
          s.name.toLowerCase().includes('box') ||
          s.name.toLowerCase().includes('square'));
      return (
        matchName ||
        matchCategory ||
        matchId ||
        isScript ||
        isGothic ||
        isSerif ||
        isSans ||
        isBubble ||
        isBoxed
      );
    });
  }, [styles, searchQuery]);

  const savedSet = useMemo(() => new Set(favorites.map((f) => f.text)), [favorites]);
  const textMetrics = useMemo(() => computeTextMetrics(text), [text]);

  const clampedSize = Math.max(
    MIN_OUTPUT_FONT_SIZE,
    Math.min(MAX_OUTPUT_FONT_SIZE, Math.round(outputFontSize))
  );
  const outputSizeClass = FONT_SIZE_CLASS_MAP[clampedSize] ?? 'text-[16px]';

  const categories: Array<{ id: FontCategory; label: { en: string; hi: string } }> = [
    { id: 'all', label: { en: `All (${TOTAL_FONT_STYLE_COUNT})`, hi: `सभी (${TOTAL_FONT_STYLE_COUNT})` } },
    { id: 'aesthetic', label: { en: 'Aesthetic', hi: 'एस्थेटिक' } },
    { id: 'gothic', label: { en: 'Gothic', hi: 'गॉथिक' } },
    { id: 'cursive', label: { en: 'Cursive', hi: 'कर्सिव' } },
    { id: 'symbols', label: { en: 'Symbols', hi: 'सिंबल्स' } },
    { id: 'serif-sans', label: { en: 'Serif & Sans', hi: 'सेरिफ़ व सैन्स' } },
    { id: 'script-gothic', label: { en: 'Cursive & Gothic', hi: 'कर्सिव व गॉथिक' } },
    { id: 'boxed-bubble', label: { en: 'Bubble & Boxed', hi: 'बबल व बॉक्स' } },
    { id: 'aesthetic-fx', label: { en: 'Aesthetic & FX', hi: 'एस्थेटिक व FX' } },
  ];

  const handleCopy = (id: string, name: string, output: string) => {
    onCopyText(output, name);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  const toggleSelectStyle = (id: string) => {
    onFeedback();
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 5) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const selectedBadgeItems: BadgeExportItem[] = useMemo(() => {
    const allGenerated = generateStyledFonts(text, 'all');
    const byId = new Map(allGenerated.map((s) => [s.id, s]));
    return selectedIds
      .map((id) => byId.get(id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({ id: s.id, label: s.name, output: s.output }));
  }, [selectedIds, text]);

  return (
    <div className="space-y-3">
      {/* Box B: Rounded Input Card with 3D Glowing Sport Motorcycle behind z-[1] controls */}
      <section
        data-testid="box-b-fonts-input"
        className="rr-glass-card relative overflow-hidden rounded-2xl p-3 sm:p-4"
      >
        <SportMotorcycleOverlay />
        <div className="relative z-[1]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="font-input-box"
              className="font-display rr-theme-gradient-text text-sm font-extrabold"
            >
              {lang === 'en' ? 'Type Your Text for Instant Unicode Fonts' : 'तुरंत स्टाइलिश फ़ॉन्ट के लिए टेक्स्ट लिखें'}
            </label>
            <span className="text-xs font-medium text-slate-300 tabular-nums">
              {TOTAL_FONT_STYLE_COUNT} {lang === 'en' ? 'Unicode Styles' : 'यूनिकोड स्टाइल्स'}
            </span>
          </div>

        {/* Quick-Access Trending Text Preset Chips */}
        <div
          data-testid="trending-phrases-bar"
          role="group"
          aria-label={lang === 'en' ? 'Quick trending text presets' : 'ट्रेंडिंग टेक्स्ट प्रीसेट चुनें'}
          className="no-scrollbar mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          <span className="shrink-0 text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {lang === 'en' ? 'Presets:' : 'प्रीसेट:'}
          </span>
          {TRENDING_PHRASE_PRESETS.map((preset) => {
            const sample = applyTrendingPhrase(preset.sampleText);
            const active = text === sample;
            return (
              <button
                key={preset.id}
                type="button"
                data-testid={`trending-pill-${preset.id}`}
                aria-pressed={active}
                title={
                  lang === 'en'
                    ? `Apply "${sample}"`
                    : `"${sample}" लागू करें`
                }
                onClick={() => {
                  onFeedback();
                  onChangeText(sample);
                }}
                className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold whitespace-nowrap transition-all active:scale-95 ${
                  active
                    ? 'border-orange-500 bg-orange-600 text-white shadow-sm'
                    : 'border-purple-400/35 bg-white/75 text-slate-800 hover:border-orange-500 hover:bg-orange-500/10 dark:border-white/15 dark:bg-black/45 dark:text-slate-100'
                }`}
              >
                <span aria-hidden="true">{preset.icon}</span>
                <span>{preset.label[lang]}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <input
              id="font-input-box"
              data-testid="font-text-input"
              type="text"
              value={text}
              onChange={(e) => {
                onChangeText(e.target.value);
              }}
              placeholder={lang === 'en' ? 'Enter name, bio, or gamer text...' : 'अपना नाम, बायो या गेमर टेक्स्ट लिखें...'}
              className="h-11 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white/80 px-3.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white dark:placeholder:text-slate-500"
            />
            {text.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onFeedback();
                  onChangeText('');
                }}
                aria-label={lang === 'en' ? 'Clear text input' : 'टेक्स्ट साफ करें'}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white/75 text-slate-700 hover:border-orange-500 dark:border-white/15 dark:bg-black/45 dark:text-slate-200"
              >
                <Eraser width={16} height={16} className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            data-testid="font-input-metrics"
            aria-live="polite"
            className={`tabular-nums flex shrink-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-xl border px-2.5 py-2 text-[11px] font-semibold sm:h-11 sm:justify-start ${
              textMetrics.isOverLimit
                ? 'border-rose-500/50 bg-rose-950/40 text-rose-200'
                : textMetrics.isNearLimit
                ? 'border-amber-500/45 bg-amber-950/30 text-amber-200'
                : 'border-white/12 bg-black/45 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span data-testid="input-char-count">
                {textMetrics.chars}/{INSTAGRAM_BIO_CHAR_LIMIT} {lang === 'en' ? 'chars' : 'अक्षर'}
              </span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span data-testid="input-word-count">
                {textMetrics.words}{' '}
                {lang === 'en'
                  ? textMetrics.words === 1
                    ? 'word'
                    : 'words'
                  : 'शब्द'}
              </span>
            </div>

            <span
              data-testid="ig-bio-limit-indicator"
              className={`inline-flex items-center gap-1 whitespace-nowrap font-bold ${
                textMetrics.isOverLimit
                  ? 'text-rose-400'
                  : textMetrics.isNearLimit
                  ? 'text-amber-300'
                  : 'text-emerald-400'
              }`}
            >
              {(textMetrics.isOverLimit || textMetrics.isNearLimit) && (
                <AlertTriangle width={12} height={12} className="h-3 w-3 shrink-0" />
              )}
              {textMetrics.isOverLimit
                ? lang === 'en'
                  ? `IG limit +${Math.abs(textMetrics.remaining)}`
                  : `IG सीमा +${Math.abs(textMetrics.remaining)}`
                : textMetrics.isNearLimit
                ? lang === 'en'
                  ? `IG near (${textMetrics.remaining} left)`
                  : `IG सीमा पास (${textMetrics.remaining} शेष)`
                : lang === 'en'
                ? 'IG Bio OK'
                : 'IG बायो सही'}
            </span>
          </div>
        </div>
        <QuickEmojiBar lang={lang} onInsert={(sym) => onChangeText(text + sym)} />

        {/* Dynamic Output Font Size Slider */}
        <div
          data-testid="font-size-slider-box"
          className="mt-3 rounded-xl border border-purple-400/25 bg-white/55 px-3 py-2.5 dark:bg-black/22"
        >
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="font-size-slider"
              className="text-xs font-bold text-slate-800 dark:text-slate-100"
            >
              {lang === 'en' ? 'Output Font Size' : 'आउटपुट फ़ॉन्ट साइज़'}
            </label>
            <div className="flex items-center gap-2">
              <span
                data-testid="font-size-value"
                className="tabular-nums text-xs font-extrabold text-orange-600 dark:text-amber-400"
              >
                {clampedSize}px
              </span>
              {clampedSize !== DEFAULT_OUTPUT_FONT_SIZE && (
                <button
                  type="button"
                  onClick={() => {
                    onFeedback();
                    onChangeOutputFontSize(DEFAULT_OUTPUT_FONT_SIZE);
                  }}
                  aria-label={lang === 'en' ? 'Reset font size to 16px' : 'फ़ॉन्ट साइज़ रीसेट करें'}
                  className="inline-flex h-6 items-center gap-1 rounded-md border border-slate-300 bg-white/80 px-1.5 text-[11px] font-bold text-slate-700 hover:border-orange-500 dark:border-white/15 dark:bg-black/50 dark:text-slate-200"
                >
                  <RotateCcw width={12} height={12} className="h-3 w-3" />
                  <span>{lang === 'en' ? 'Reset' : 'रीसेट'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-1.5 flex items-center gap-2.5">
            <span className="tabular-nums text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {MIN_OUTPUT_FONT_SIZE}px
            </span>
            <input
              id="font-size-slider"
              data-testid="font-size-slider"
              type="range"
              min={MIN_OUTPUT_FONT_SIZE}
              max={MAX_OUTPUT_FONT_SIZE}
              step={1}
              value={clampedSize}
              onChange={(e) => onChangeOutputFontSize(Number(e.target.value))}
              className="h-2 min-w-0 flex-1 cursor-pointer appearance-none rounded-lg bg-slate-300 accent-orange-500 dark:bg-zinc-700"
            />
            <span className="tabular-nums text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {MAX_OUTPUT_FONT_SIZE}px
            </span>
          </div>
        </div>

        {/* Clear 1-line note explaining direct Unicode pasting */}
        <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
          {lang === 'en'
            ? 'Unicode fonts paste directly into WhatsApp, Instagram, YouTube, and games without installing a separate keyboard.'
            : 'यूनिकोड फ़ॉन्ट बिना अलग कीबोर्ड इंस्टॉल किए सीधे WhatsApp, Instagram, YouTube और गेम्स में पेस्ट होते हैं।'}
        </p>

        {/* Category Filter Buttons */}
        <div
          className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5"
          role="group"
          aria-label={lang === 'en' ? 'Filter font categories' : 'फ़ॉन्ट श्रेणी चुनें'}
        >
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onFeedback();
                  setCategory(cat.id);
                }}
                aria-pressed={active}
                className={`h-9 shrink-0 rounded-lg border px-3 text-xs font-bold whitespace-nowrap transition-colors ${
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
        </div>
      </section>

      {/* Instant Search Filter Bar */}
      <section
        data-testid="font-search-bar"
        className="rr-glass-card rounded-2xl p-3 sm:p-3.5 space-y-2"
      >
        <div className="relative flex items-center">
          <Search width={16} height={16} className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
          <input
            id="font-search-filter"
            data-testid="font-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search 67+ styles by name or category (e.g. bold, gothic, script)...'
                : 'नाम या स्टाइल से खोजें (जैसे bold, gothic, script)...'
            }
            className="h-10 w-full rounded-xl border border-slate-300 bg-white/80 pl-9 pr-24 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white dark:placeholder:text-slate-500"
          />
          <div className="absolute right-2 flex items-center gap-1.5">
            {searchQuery && (
              <button
                type="button"
                data-testid="clear-search-btn"
                onClick={() => {
                  onFeedback();
                  setSearchQuery('');
                }}
                aria-label={lang === 'en' ? 'Clear search filter' : 'सर्च साफ करें'}
                className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X width={14} height={14} className="h-3.5 w-3.5" />
              </button>
            )}
            <span
              data-testid="search-results-count"
              className="tabular-nums rounded-md bg-slate-200/80 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200"
            >
              {filteredStyles.length}
            </span>
          </div>
        </div>

        {/* Quick Style Filter Chips & Multi-PNG Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Quick:' : 'त्वरित:'}
            </span>
            {['Bold', 'Gothic', 'Script', 'Bubble', 'Italic', 'Spaced', 'Glitch'].map((tag) => {
              const active = searchQuery.toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  data-testid={`quick-filter-${tag.toLowerCase()}`}
                  onClick={() => {
                    onFeedback();
                    setSearchQuery(active ? '' : tag);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    active
                      ? 'border border-orange-500 bg-orange-600 text-white'
                      : 'border border-slate-200 bg-white/60 text-slate-700 hover:border-orange-400 dark:border-white/10 dark:bg-black/35 dark:text-slate-300'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            data-testid="toggle-multi-png-btn"
            onClick={() => {
              onFeedback();
              setSelectMode((prev) => !prev);
            }}
            aria-pressed={selectMode}
            className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-bold whitespace-nowrap transition-colors ${
              selectMode
                ? 'border-purple-500 bg-purple-600 text-white'
                : 'border-slate-200 bg-white/75 text-slate-700 hover:border-orange-400 dark:border-white/15 dark:bg-black/45 dark:text-slate-200'
            }`}
          >
            <Layers width={14} height={14} className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Multi-PNG' : 'मल्टी-PNG'}</span>
          </button>
        </div>

        {selectMode && (
          <div
            data-testid="multi-png-toolbar"
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-purple-500/35 bg-purple-500/10 px-3 py-2"
          >
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 tabular-nums">
              {selectedBadgeItems.length}/5{' '}
              {lang === 'en'
                ? 'styles selected for PNG badge'
                : 'स्टाइल PNG बैज के लिए चुने गए'}
            </span>
            <div className="flex items-center gap-1.5">
              {selectedBadgeItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onFeedback();
                    setSelectedIds([]);
                  }}
                  className="h-8 rounded-lg border border-slate-300 bg-white/80 px-2.5 text-xs font-bold text-slate-700 hover:border-orange-400 dark:border-white/15 dark:bg-black/50 dark:text-slate-200"
                >
                  {lang === 'en' ? 'Clear' : 'साफ'}
                </button>
              )}
              <button
                type="button"
                data-testid="export-selected-png-btn"
                disabled={selectedBadgeItems.length === 0}
                onClick={() => {
                  onFeedback();
                  onExportPng(selectedBadgeItems);
                }}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-gradient-to-r from-orange-600 to-purple-600 px-3 text-xs font-bold text-white shadow-sm hover:brightness-110 disabled:opacity-45"
              >
                <ImageDown width={14} height={14} className="h-3.5 w-3.5" />
                <span>
                  {lang === 'en'
                    ? `Export PNG (${selectedBadgeItems.length})`
                    : `PNG एक्सपोर्ट (${selectedBadgeItems.length})`}
                </span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Three Subtle Tilted Stepped-Gradient Feature Cards (1, 2, 3) */}
      <SteppedFeatureCards
        lang={lang}
        onFocusFontInput={() => {
          onFeedback();
          const input = document.getElementById('font-input-box');
          input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          input?.focus();
        }}
        onOpenNicknames={() => {
          onFeedback();
          onOpenNicknames();
        }}
        onQuickExportPng={() => {
          onFeedback();
          const top = filteredStyles[0] ?? styles[0];
          if (top) {
            onExportPng([{ id: top.id, label: top.name, output: top.output }]);
          }
        }}
      />

      {/* Live Generated Unicode Styles List */}
      {filteredStyles.length === 0 ? (
        <div
          data-testid="no-fonts-found"
          className="rr-glass-card flex flex-col items-center justify-center rounded-2xl p-8 text-center"
        >
          <Search width={32} height={32} className="h-8 w-8 text-slate-400 dark:text-slate-500" />
          <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
            {lang === 'en'
              ? `No styles matching "${searchQuery}"`
              : `"${searchQuery}" से मिलता कोई स्टाइल नहीं`}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'en'
              ? 'Try searching for bold, script, gothic, bubble, or cursive.'
              : 'bold, script, gothic या bubble लिखकर खोजें।'}
          </p>
          <button
            type="button"
            onClick={() => {
              onFeedback();
              setSearchQuery('');
            }}
            className="mt-3.5 inline-flex h-9 items-center rounded-xl bg-orange-600 px-4 text-xs font-bold text-white hover:bg-orange-500"
          >
            {lang === 'en' ? 'Show All Styles' : 'सभी स्टाइल दिखाएं'}
          </button>
        </div>
      ) : (
        <div
          data-testid="font-styles-grid"
          className="grid grid-cols-1 gap-2.5 md:grid-cols-2"
        >
          {filteredStyles.map((style, idx) => {
            const isSaved = savedSet.has(style.output);
            const justCopied = copiedId === style.id;
            const isSelected = selectedIds.includes(style.id);
            const staggerClass = `rr-stagger-${Math.min(idx, 11)}`;
            return (
              <div
                key={revealWave > 0 ? `${style.id}-${revealWave}` : style.id}
                data-testid={`font-card-${style.id}`}
                className={`rr-result-card rr-glass-tile rr-font-card-enter ${staggerClass} flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-3 ${
                  justCopied ? 'rr-result-card-copied' : ''
                } ${
                  selectMode && isSelected
                    ? 'border-orange-500 ring-1 ring-orange-500/60 shadow-[0_0_20px_rgba(249,115,22,0.3)]'
                    : ''
                }`}
              >
                {selectMode && (
                  <button
                    type="button"
                    data-testid={`select-font-${style.id}`}
                    onClick={() => toggleSelectStyle(style.id)}
                    aria-pressed={isSelected}
                    aria-label={`${lang === 'en' ? 'Select for PNG badge' : 'PNG बैज के लिए चुनें'} ${style.name}`}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      isSelected
                        ? 'border-orange-500 bg-orange-600 text-white'
                        : 'border-slate-300 bg-white/80 text-transparent dark:border-white/25 dark:bg-black/50'
                    }`}
                  >
                    <Check width={14} height={14} className="h-3.5 w-3.5" />
                  </button>
                )}

                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">
                    {style.name}
                  </div>
                  <div
                    className={`mt-0.5 min-w-0 break-words font-medium leading-snug text-slate-900 dark:text-white ${outputSizeClass}`}
                    data-testid={`font-output-${style.id}`}
                  >
                    {style.output}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    data-testid={`png-btn-${style.id}`}
                    onClick={() => {
                      onFeedback();
                      onExportPng([
                        { id: style.id, label: style.name, output: style.output },
                      ]);
                    }}
                    aria-label={`${lang === 'en' ? 'Export PNG badge' : 'PNG बैज एक्सपोर्ट'} ${style.name}`}
                    title={lang === 'en' ? 'Export PNG Badge' : 'PNG बैज डाउनलोड'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/65 text-slate-600 hover:border-purple-400 hover:text-purple-600 dark:border-white/15 dark:bg-black/40 dark:text-slate-300 dark:hover:text-purple-300"
                  >
                    <ImageDown width={16} height={16} className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onToggleFavorite({
                        kind: 'font',
                        label: style.name,
                        text: style.output,
                      })
                    }
                    aria-label={
                      isSaved
                        ? `${lang === 'en' ? 'Remove saved' : 'हटाएं'} ${style.name}`
                        : `${lang === 'en' ? 'Save' : 'सेव करें'} ${style.name}`
                    }
                    aria-pressed={isSaved}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                      isSaved
                        ? 'border-amber-500/60 bg-amber-500/20 text-amber-600 dark:text-amber-300'
                        : 'border-slate-200 bg-white/65 text-slate-600 hover:border-orange-400 dark:border-white/15 dark:bg-black/40 dark:text-slate-300'
                    }`}
                  >
                    <Bookmark width={16} height={16} className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>

                  <CopyActionButton
                    lang={lang}
                    copied={justCopied}
                    testId={`copy-font-${style.id}`}
                    ariaLabel={`${lang === 'en' ? 'Copy' : 'कॉपी'} ${style.name}`}
                    onCopy={() => handleCopy(style.id, style.name, style.output)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
