import React from 'react';
import { ImageDown, Sparkles, Type } from 'lucide-react';
import type { Language } from '../types';

interface SteppedFeatureCardsProps {
  lang: Language;
  onFocusFontInput: () => void;
  onOpenNicknames: () => void;
  onQuickExportPng: () => void;
}

export const SteppedFeatureCards: React.FC<SteppedFeatureCardsProps> = ({
  lang,
  onFocusFontInput,
  onOpenNicknames,
  onQuickExportPng,
}) => {
  const cards = [
    {
      num: '1',
      tiltDeg: '-1.2deg',
      icon: Type,
      title: {
        en: 'Instant Unicode Studio',
        hi: 'तुरंत यूनिकोड स्टूडियो',
      },
      desc: {
        en: '67+ stylish fonts ready for WhatsApp, IG bios & YouTube.',
        hi: 'WhatsApp, IG बायो और YouTube के लिए 67+ स्टाइलिश फ़ॉन्ट्स।',
      },
      cta: { en: 'Type Text', hi: 'टेक्स्ट लिखें' },
      onClick: onFocusFontInput,
    },
    {
      num: '2',
      tiltDeg: '1.1deg',
      icon: Sparkles,
      title: {
        en: 'Pro Gamer Tags',
        hi: 'प्रो गेमर नेम टैग्स',
      },
      desc: {
        en: 'Custom clan prefixes, crowns & wings for BGMI and FF.',
        hi: 'BGMI और FF के लिए क्लैन टैग्स, क्राउन और सिंबल्स।',
      },
      cta: { en: 'Open Nicknames', hi: 'निकनेम खोलें' },
      onClick: onOpenNicknames,
    },
    {
      num: '3',
      tiltDeg: '-0.9deg',
      icon: ImageDown,
      title: {
        en: 'HD PNG Badge Export',
        hi: 'HD PNG बैज एक्सपोर्ट',
      },
      desc: {
        en: 'Save crisp 1-tap or multi-style badges offline anytime.',
        hi: '1-टैप या मल्टी-स्टाइल PNG बैज ऑफलाइन डाउनलोड करें।',
      },
      cta: { en: 'Export Badge', hi: 'PNG एक्सपोर्ट' },
      onClick: onQuickExportPng,
    },
  ] as const;

  return (
    <section
      data-testid="stepped-feature-cards"
      aria-label={lang === 'en' ? 'Studio highlights' : 'स्टूडियो विशेषताएं'}
      className="grid grid-cols-1 gap-4 px-2 py-1.5 sm:grid-cols-3 sm:gap-5"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <button
            key={card.num}
            type="button"
            data-testid={`stepped-card-${card.num}`}
            onClick={card.onClick}
            style={{ '--rr-card-tilt': card.tiltDeg } as React.CSSProperties}
            className="rr-stepped-gradient-card group relative flex flex-col justify-between p-3.5 text-left"
          >
            {/* Stepped Pixel-Corner Accent Blocks synced to active orb gradient */}
            <span aria-hidden="true" className="rr-pixel-corner-tl" />
            <span aria-hidden="true" className="rr-pixel-corner-br" />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  data-testid={`stepped-card-num-${card.num}`}
                  className="tabular-nums inline-flex h-6 min-w-[24px] items-center justify-center rounded border border-white/20 bg-black/70 px-1.5 font-mono text-xs font-extrabold text-white"
                >
                  {card.num}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-black/60 text-slate-200 transition-colors group-hover:text-white">
                  <Icon width={14} height={14} className="h-3.5 w-3.5" />
                </span>
              </div>

              <h3 className="font-display rr-theme-gradient-text mt-2.5 text-sm font-extrabold leading-snug">
                {card.title[lang]}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {card.desc[lang]}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] font-bold text-slate-100">
              <span>{card.cta[lang]}</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </div>
          </button>
        );
      })}
    </section>
  );
};
