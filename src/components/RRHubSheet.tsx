import React from 'react';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import {
  APP_SUITE_LIST,
  LIVE_APP_COUNT,
  LIVE_APP_PILL_CLASS,
  WHATS_NEW_ITEMS,
} from '../data/appSuite';
import { AppSuiteIcon } from './BrandAndAppIcons';
import { OfficialSocialChannelsCard } from './OfficialSocialChannelsCard';
import type { Language, MainTab } from '../types';

interface RRHubSheetProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onNavigateSuite: (tab: MainTab) => void;
}

export const RRHubSheet: React.FC<RRHubSheetProps> = ({
  open,
  lang,
  onClose,
  onNavigateSuite,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="RR Tech Labs Hub"
    >
      <div className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-purple-500/30 bg-zinc-950/95 p-4 text-slate-100 shadow-2xl backdrop-blur-xl sm:rounded-3xl sm:p-5">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-zinc-700 sm:hidden" />
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <h2 className="font-display rr-theme-gradient-text text-base font-extrabold">
              {lang === 'en' ? 'RR Tech Labs Hub' : 'RR Tech Labs हब'}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === 'en'
                ? "1) What's New · 2) Official Social Channels · 3) RR Tech Labs App Suite"
                : '1) नए अपडेट्स · 2) आधिकारिक सोशल चैनल्स · 3) RR Tech Labs ऐप सूट'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close RR Tech Labs Hub' : 'हब बंद करें'}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 hover:bg-zinc-800"
          >
            <X width={18} height={18} className="h-[18px] w-[18px]" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* 1) What's New */}
          <div data-testid="hub-section-whats-new">
            <div className="flex items-center gap-1.5 text-xs font-bold text-orange-400">
              <Sparkles width={14} height={14} className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? "What's New" : 'नए अपडेट्स'}</span>
            </div>
            <div className="mt-2 flex flex-col gap-2">
              {WHATS_NEW_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-zinc-900/90 p-3"
                >
                  <div className="text-xs font-bold text-white">
                    {item.title[lang]}
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    {item.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2) Official Social Channels */}
          <OfficialSocialChannelsCard lang={lang} variant="hub" />

          {/* 3) RR Tech Labs App Suite */}
          <div data-testid="hub-section-app-suite">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">
                  {lang === 'en' ? 'RR Tech Labs App Suite' : 'RR Tech Labs ऐप सूट'}
                </span>
                <span className="tabular-nums rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  {LIVE_APP_COUNT} / {LIVE_APP_COUNT} Live
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateSuite('suite');
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-orange-400"
              >
                <span>{lang === 'en' ? 'Settings' : 'सेटिंग्स'}</span>
                <ArrowRight width={14} height={14} className="h-3.5 w-3.5" />
              </button>
            </div>
            <div
              data-testid="hub-appsuite-list"
              className="mt-2 flex flex-col gap-2"
            >
              {APP_SUITE_LIST.filter((app) => app.id !== 'stylish-fonts').map((app) => {
                const isLive = app.status === 'live';
                return (
                  <div
                    key={app.id}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-900/90 px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <AppSuiteIcon item={app} size="lg" />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-white">
                          {app.name}
                        </div>
                        <div className="truncate text-[11px] text-slate-400">
                          {app.subtitle[lang]}
                        </div>
                      </div>
                    </div>
                    {isLive && app.url ? (
                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        aria-label={`${lang === 'en' ? 'Open' : 'खोलें'} ${app.name}`}
                        className={LIVE_APP_PILL_CLASS}
                      >
                        {app.statusLabel[lang]}
                      </a>
                    ) : (
                      <span className="inline-flex h-7 shrink-0 items-center rounded-lg border border-white/10 bg-zinc-800 px-2.5 text-[11px] font-semibold text-slate-400">
                        {app.statusLabel[lang]}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
