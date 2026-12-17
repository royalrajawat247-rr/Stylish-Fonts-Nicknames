import React, { useEffect, useRef, useState } from 'react';
import { Check, Download, ImageDown, Trash2, X } from 'lucide-react';
import type { BadgeAspectRatio, BadgeExportItem, BadgeThemeId, Language } from '../types';
import {
  BADGE_THEMES,
  downloadFontBadgePng,
  getBadgeDimensions,
  renderFontBadgeToCanvas,
} from '../utils/pngBadgeExporter';

interface PngBadgeModalProps {
  open: boolean;
  lang: Language;
  items: BadgeExportItem[];
  onRemoveItem: (id: string) => void;
  onClose: () => void;
  onDownloaded: (filename: string) => void;
  onFeedback: () => void;
}

const THEME_ORDER: BadgeThemeId[] = [
  'amoled-neon',
  'royal-gold',
  'cyber-cyan',
  'clean-light',
];

export const PngBadgeModal: React.FC<PngBadgeModalProps> = ({
  open,
  lang,
  items,
  onRemoveItem,
  onClose,
  onDownloaded,
  onFeedback,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [themeId, setThemeId] = useState<BadgeThemeId>('amoled-neon');
  const [aspect, setAspect] = useState<BadgeAspectRatio>('wide');
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || items.length === 0 || !canvasRef.current) return;
    renderFontBadgeToCanvas(canvasRef.current, {
      items,
      themeId,
      aspect,
      showLabels,
    });
  }, [open, items, themeId, aspect, showLabels]);

  if (!open || items.length === 0) return null;

  const dims = getBadgeDimensions(aspect);

  const handleDownload = async () => {
    onFeedback();
    setIsDownloading(true);
    try {
      const filename = await downloadFontBadgePng({
        items,
        themeId,
        aspect,
        showLabels,
      });
      onDownloaded(filename);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-2 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="png-badge-modal-title"
      data-testid="png-badge-modal"
    >
      <div
        className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl border border-purple-500/30 bg-white p-4 shadow-2xl dark:bg-zinc-950 sm:p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-purple-600 text-white shadow-sm">
              <ImageDown width={18} height={18} className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2
                id="png-badge-modal-title"
                className="font-display text-base font-bold text-slate-900 dark:text-white"
              >
                {lang === 'en' ? 'PNG Badge Exporter' : 'PNG बैज एक्सपोर्टर'}
              </h2>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <span className="tabular-nums">
                  {dims.width} × {dims.height} px
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {items.length} {lang === 'en' ? (items.length === 1 ? 'style' : 'styles') : 'स्टाइल'}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close PNG exporter' : 'PNG एक्सपोर्टर बंद करें'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 hover:border-orange-500 dark:border-white/15 dark:bg-zinc-900 dark:text-slate-200"
          >
            <X width={16} height={16} className="h-4 w-4" />
          </button>
        </div>

        {/* Live Canvas Preview */}
        <div className="mt-3.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-2 dark:border-white/10 dark:bg-black/60">
          <div className="flex items-center justify-center">
            <canvas
              ref={canvasRef}
              data-testid="png-badge-preview-canvas"
              className={`h-auto max-h-[260px] w-auto max-w-full rounded-lg shadow-md ${
                aspect === 'square' ? 'aspect-square' : 'aspect-[1200/630]'
              }`}
            />
          </div>
        </div>

        {/* Theme Selector */}
        <div className="mt-3.5 space-y-3">
          <div>
            <div className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === 'en' ? 'Badge Theme' : 'बैज थीम'}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {THEME_ORDER.map((id) => {
                const spec = BADGE_THEMES[id];
                const active = themeId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    data-testid={`badge-theme-${id}`}
                    onClick={() => {
                      onFeedback();
                      setThemeId(id);
                    }}
                    aria-pressed={active}
                    className={`flex h-10 items-center gap-2 rounded-xl border px-2.5 text-xs font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'border-orange-500 bg-orange-600/15 text-orange-700 dark:bg-orange-500/20 dark:text-amber-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-orange-400 dark:border-white/15 dark:bg-zinc-900 dark:text-slate-200'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 rounded-full border border-white/40 shadow-sm"
                      style={{ background: spec.swatchGradient }}
                    />
                    <span className="truncate">{spec.name[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Format & Style Labels Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-zinc-900"
              role="group"
              aria-label={lang === 'en' ? 'Badge aspect ratio' : 'बैज आकार'}
            >
              <button
                type="button"
                data-testid="badge-aspect-wide"
                onClick={() => {
                  onFeedback();
                  setAspect('wide');
                }}
                aria-pressed={aspect === 'wide'}
                className={`h-8 rounded-lg px-3 text-xs font-bold whitespace-nowrap transition-colors ${
                  aspect === 'wide'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {lang === 'en' ? 'Wide 1200×630' : 'वाइड 1200×630'}
              </button>
              <button
                type="button"
                data-testid="badge-aspect-square"
                onClick={() => {
                  onFeedback();
                  setAspect('square');
                }}
                aria-pressed={aspect === 'square'}
                className={`h-8 rounded-lg px-3 text-xs font-bold whitespace-nowrap transition-colors ${
                  aspect === 'square'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {lang === 'en' ? 'Square 1080×1080' : 'स्क्वायर 1080×1080'}
              </button>
            </div>

            <button
              type="button"
              data-testid="badge-toggle-labels"
              onClick={() => {
                onFeedback();
                setShowLabels((prev) => !prev);
              }}
              aria-pressed={showLabels}
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-bold whitespace-nowrap transition-colors ${
                showLabels
                  ? 'border-orange-500/60 bg-orange-500/15 text-orange-700 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-white/15 dark:bg-zinc-900 dark:text-slate-300'
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-4 w-4 items-center justify-center rounded border ${
                  showLabels
                    ? 'border-orange-500 bg-orange-600 text-white'
                    : 'border-slate-400 dark:border-slate-600'
                }`}
              >
                {showLabels && <Check width={12} height={12} className="h-3 w-3" />}
              </span>
              <span>{lang === 'en' ? 'Show Style Names' : 'स्टाइल नाम दिखाएं'}</span>
            </button>
          </div>

          {/* Included Outputs (when multiple selected) */}
          {items.length > 1 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-white/10 dark:bg-zinc-900/70">
              <div className="mb-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {lang === 'en'
                  ? `Included Font Outputs (${items.length})`
                  : `शामिल फ़ॉन्ट आउटपुट (${items.length})`}
              </div>
              <div className="max-h-28 space-y-1.5 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-2.5 py-1.5 dark:border-white/10 dark:bg-black/45"
                  >
                    <div className="min-w-0 flex-1 truncate text-xs text-slate-900 dark:text-white">
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        {item.label}:{' '}
                      </span>
                      <span>{item.output}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onFeedback();
                        onRemoveItem(item.id);
                      }}
                      aria-label={`${lang === 'en' ? 'Remove' : 'हटाएं'} ${item.label}`}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 width={14} height={14} className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-xl border border-slate-200 bg-slate-100 px-4 text-xs font-bold text-slate-700 hover:border-slate-300 dark:border-white/15 dark:bg-zinc-900 dark:text-slate-200"
          >
            {lang === 'en' ? 'Close' : 'बंद करें'}
          </button>

          <button
            type="button"
            data-testid="download-png-badge-btn"
            disabled={isDownloading}
            onClick={handleDownload}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 px-5 text-xs font-bold text-white shadow-md hover:brightness-110 active:scale-[0.98] disabled:opacity-60 sm:flex-none"
          >
            <Download width={16} height={16} className="h-4 w-4" />
            <span>
              {isDownloading
                ? lang === 'en'
                  ? 'Exporting...'
                  : 'एक्सपोर्ट हो रहा है...'
                : lang === 'en'
                ? 'Download PNG Badge'
                : 'PNG बैज डाउनलोड करें'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
