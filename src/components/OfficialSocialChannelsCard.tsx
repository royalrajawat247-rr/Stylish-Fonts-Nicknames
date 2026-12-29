import React from 'react';
import { OFFICIAL_SOCIAL_CHANNELS } from '../data/appSuite';
import { SocialChannelIcon } from './BrandAndAppIcons';
import type { Language } from '../types';

interface OfficialSocialChannelsCardProps {
  lang: Language;
  variant: 'hub' | 'settings';
  onFeedback?: () => void;
}

export const OfficialSocialChannelsCard: React.FC<OfficialSocialChannelsCardProps> = ({
  lang,
  variant,
  onFeedback,
}) => {
  const isSettings = variant === 'settings';
  const sectionTestId = isSettings ? 'settings-section-socials' : 'hub-section-socials';
  const listTestId = isSettings ? 'settings-socials-list' : 'hub-socials-list';
  const rowTestPrefix = isSettings ? 'settings-social-' : 'hub-social-';

  return (
    <section
      data-testid={sectionTestId}
      className={`${
        isSettings ? 'rr-glass-card' : 'bg-black/65'
      } rounded-2xl border border-white/[0.08] p-3`}
    >
      {/* Header: Gold Eyebrow + 4-Color Gradient Title + Translucent Rose Verified Pill */}
      <div className="mb-2.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold leading-tight tracking-wide text-amber-300/90">
            {lang === 'en' ? 'Official Social Networks' : 'आधिकारिक सोशल नेटवर्क'}
          </p>
          <h2 className="font-display rr-social-gradient-text mt-0.5 text-[15px] font-bold leading-snug">
            {lang === 'en' ? 'Official Social Channels' : 'आधिकारिक सोशल चैनल्स'}
          </h2>
        </div>

        <span
          data-testid={`${variant}-socials-verified-badge`}
          className="inline-flex shrink-0 items-center rounded-full border border-rose-500/35 bg-rose-500/12 px-2.5 py-0.5 text-[10.5px] font-bold text-rose-200 shadow-[0_0_12px_rgba(244,63,94,0.18)]"
        >
          {lang === 'en' ? 'Verified ↗' : 'सत्यापित ↗'}
        </span>
      </div>

      {/* Three Identical Sleek Rows (Dark AMOLED Inner Cards, Valid Sibling External Anchors) */}
      <div data-testid={listTestId} className="flex flex-col gap-2">
        {OFFICIAL_SOCIAL_CHANNELS.map((social) => (
          <div
            key={social.id}
            className="flex min-h-[56px] w-full items-center justify-between gap-2.5 rounded-xl border border-white/[0.08] bg-[#07090F]/95 px-2.5 sm:px-3 py-2.5 transition-colors hover:border-white/[0.16] hover:bg-[#0B0F1A]"
          >
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`${rowTestPrefix}${social.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onFeedback?.();
              }}
              className="flex min-w-0 flex-1 items-center gap-2.5 focus:outline-none"
            >
              <SocialChannelIcon kind={social.id} />
              <div className="min-w-0">
                <div className="truncate text-[12.5px] font-bold leading-tight text-white">
                  {social.title[lang]}
                </div>
                <div className="mt-0.5 truncate text-[10.5px] sm:text-[11px] leading-tight text-slate-400">
                  {social.subtitle[lang]}
                </div>
              </div>
            </a>

            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`${rowTestPrefix}${social.id}-cta`}
              aria-label={`${social.ctaLabel[lang].replace(' ↗', '')} ${social.title[lang]}`}
              onClick={(e) => {
                e.stopPropagation();
                onFeedback?.();
              }}
              className={`inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2.5 text-[11px] font-bold whitespace-nowrap transition-colors ${social.ctaClass}`}
            >
              {social.ctaLabel[lang]}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
