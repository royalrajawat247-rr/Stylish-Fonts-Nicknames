import React, { useId, useState } from 'react';
import type { AppSuiteItem, SocialChannelKind } from '../data/appSuite';
import jobreadyImg from '../assets/images/icon_jobready_cv_1798551304152.jpg';
import purepdfImg from '../assets/images/icon_pure_pdf_1798551303185.jpg';
import royalvaultImg from '../assets/images/icon_royal_vault_1798551303581.jpg';
import digitalsevaImg from '../assets/images/icon_digital_seva_1798551305183.jpg';
import stylishfontsImg from '../assets/images/icon_stylish_fonts_1798551305493.jpg';
import billbookImg from '../assets/images/icon_billbook_gst_1798551304572.jpg';

const PHOTO_APP_LOGOS: Partial<Record<AppSuiteItem['iconKind'], string>> = {
  jobready: jobreadyImg,
  purepdf: purepdfImg,
  royalvault: royalvaultImg,
  digitalseva: digitalsevaImg,
  stylishfonts: stylishfontsImg,
  billbook: billbookImg,
};

export const GlossyInstagramIcon: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const uid = useId().replace(/:/g, '');
  const dim = size === 'lg' ? 44 : 34;
  const cls = size === 'lg' ? 'h-11 w-11 rounded-xl' : 'h-[34px] w-[34px] rounded-lg';
  return (
    <svg
      viewBox="0 0 48 48"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 shadow-[0_6px_14px_rgba(214,36,159,0.28)] ring-1 ring-white/25`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`igGrad-${uid}`} cx="28%" cy="105%" r="145%">
          <stop offset="0%" stopColor="#fff099" />
          <stop offset="14%" stopColor="#ffd25a" />
          <stop offset="44%" stopColor="#fd5949" />
          <stop offset="68%" stopColor="#d6249f" />
          <stop offset="94%" stopColor="#285aeb" />
        </radialGradient>
        <linearGradient id={`igGloss-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="48%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`igRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#igGrad-${uid})`} />
      <rect width="48" height="48" rx="12" fill={`url(#igGloss-${uid})`} />
      <rect
        x="1.2"
        y="1.2"
        width="45.6"
        height="45.6"
        rx="10.8"
        fill="none"
        stroke={`url(#igRim-${uid})`}
        strokeWidth="1.5"
      />
      <rect x="11.5" y="12.5" width="25" height="25" rx="7.2" fill="#000000" fillOpacity="0.22" />
      <rect x="11" y="11" width="26" height="26" rx="7.5" fill="none" stroke="#fff" strokeWidth="2.9" />
      <circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" strokeWidth="2.9" />
      <circle cx="32.2" cy="15.8" r="1.9" fill="#fff" />
    </svg>
  );
};

export const GlossyTelegramIcon: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const uid = useId().replace(/:/g, '');
  const dim = size === 'lg' ? 44 : 34;
  const cls = size === 'lg' ? 'h-11 w-11 rounded-xl' : 'h-[34px] w-[34px] rounded-lg';
  return (
    <svg
      viewBox="0 0 48 48"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 shadow-[0_6px_14px_rgba(14,165,233,0.28)] ring-1 ring-white/25`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`tgBg-${uid}`} cx="30%" cy="20%" r="105%">
          <stop offset="0%" stopColor="#67d5ff" />
          <stop offset="52%" stopColor="#26a5e4" />
          <stop offset="100%" stopColor="#0f5e9c" />
        </radialGradient>
        <linearGradient id={`tgGloss-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="46%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`tgRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#082f49" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#tgBg-${uid})`} />
      <rect width="48" height="48" rx="12" fill={`url(#tgGloss-${uid})`} />
      <rect
        x="1.2"
        y="1.2"
        width="45.6"
        height="45.6"
        rx="10.8"
        fill="none"
        stroke={`url(#tgRim-${uid})`}
        strokeWidth="1.5"
      />
      <path
        d="M35.5 15.8L11.8 24.9c-1.6.6-1.6 1.5-.3 1.9l6.1 1.9 14.1-8.9c.7-.4 1.3-.2.8.3L21.1 30.4l-.4 6.3c.6 0 .9-.3 1.2-.6l3-2.9 6.2 4.6c1.1.6 2 .3 2.3-1.1l4.1-19.3c.4-1.7-.7-2.4-2-1.6z"
        fill="#082f49"
        fillOpacity="0.26"
      />
      <path
        d="M35.5 14.3L11.8 23.4c-1.6.6-1.6 1.5-.3 1.9l6.1 1.9 14.1-8.9c.7-.4 1.3-.2.8.3L21.1 28.9l-.4 6.3c.6 0 .9-.3 1.2-.6l3-2.9 6.2 4.6c1.1.6 2 .3 2.3-1.1l4.1-19.3c.4-1.7-.7-2.4-2-1.6z"
        fill="#ffffff"
      />
    </svg>
  );
};

export const GlossyWhatsAppIcon: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const uid = useId().replace(/:/g, '');
  const dim = size === 'lg' ? 44 : 34;
  const cls = size === 'lg' ? 'h-11 w-11 rounded-xl' : 'h-[34px] w-[34px] rounded-lg';
  return (
    <svg
      viewBox="0 0 48 48"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 shadow-[0_6px_14px_rgba(16,185,129,0.34)] ring-1 ring-emerald-200/35`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`waBg-${uid}`} cx="32%" cy="18%" r="108%">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="40%" stopColor="#22c55e" />
          <stop offset="78%" stopColor="#059669" />
          <stop offset="100%" stopColor="#022c22" />
        </radialGradient>
        <linearGradient id={`waGloss-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.58" />
          <stop offset="44%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`waRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.82" />
          <stop offset="48%" stopColor="#34d399" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#022c22" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id={`waGlyph-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dcfce7" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#waBg-${uid})`} />
      <rect width="48" height="48" rx="12" fill={`url(#waGloss-${uid})`} />
      <rect
        x="1.2"
        y="1.2"
        width="45.6"
        height="45.6"
        rx="10.8"
        fill="none"
        stroke={`url(#waRim-${uid})`}
        strokeWidth="1.6"
      />
      <ellipse cx="24" cy="10.5" rx="15" ry="5.5" fill="#ffffff" fillOpacity="0.18" />
      <path
        d="M24 11.4c-7.1 0-12.9 5.7-12.9 12.7 0 2.2.6 4.4 1.7 6.3L11 38l7.8-2c1.6.9 3.4 1.3 5.2 1.3 7.1 0 12.9-5.7 12.9-12.7S31.1 11.4 24 11.4z"
        fill="#022c22"
        fillOpacity="0.32"
      />
      <path
        d="M24 10c-7.1 0-12.9 5.7-12.9 12.7 0 2.2.6 4.4 1.7 6.3L11 36.6l7.8-2c1.6.9 3.4 1.3 5.2 1.3 7.1 0 12.9-5.7 12.9-12.7S31.1 10 24 10z"
        fill="none"
        stroke={`url(#waGlyph-${uid})`}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M19.8 16.9c-.4-.8-.8-.8-1.1-.8h-1c-.3 0-.9.1-1.4.6-.5.5-1.8 1.7-1.8 4.2s1.8 4.9 2.1 5.2c.3.3 3.5 5.6 8.7 7.6 4.3 1.7 5.2 1.3 6.1 1.3.9-.1 3-1.2 3.4-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.5-.3-1-.6s-3-1.5-3.5-1.6c-.5-.2-.8-.3-1.1.2-.3.5-1.3 1.6-1.6 1.9-.3.3-.6.4-1.1.1-.5-.3-2.1-.8-4-2.5-1.5-1.3-2.5-2.9-2.8-3.4-.3-.5 0-.8.2-1 .2-.2.5-.6.7-.9.2-.3.3-.5.5-.8.2-.3.1-.6 0-.9-.1-.3-1.1-2.6-1.5-3.5z"
        fill={`url(#waGlyph-${uid})`}
        transform="translate(1.4, -2.5) scale(0.92)"
      />
    </svg>
  );
};

export const SocialChannelIcon: React.FC<{ kind: SocialChannelKind; size?: 'sm' | 'lg' }> = ({
  kind,
}) => {
  const config: Record<
    SocialChannelKind,
    { src: string; alt: string; frameCls: string }
  > = {
    instagram: {
      src: '/icons/instagram-3d.png',
      alt: 'Instagram',
      frameCls:
        'border-pink-500/60 shadow-[0_0_12px_rgba(236,72,153,0.28),inset_0_0_8px_rgba(236,72,153,0.12)]',
    },
    telegram: {
      src: '/icons/telegram-3d.png',
      alt: 'Telegram',
      frameCls:
        'border-sky-400/60 shadow-[0_0_12px_rgba(56,189,248,0.28),inset_0_0_8px_rgba(56,189,248,0.12)]',
    },
    whatsapp: {
      src: '/icons/whatsapp-3d.png',
      alt: 'WhatsApp',
      frameCls:
        'border-emerald-400/60 shadow-[0_0_12px_rgba(52,211,153,0.28),inset_0_0_8px_rgba(52,211,153,0.12)]',
    },
  };

  const item = config[kind];

  return (
    <span
      className={`relative flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-[#000000] ${item.frameCls}`}
    >
      <img
        src={item.src}
        alt={item.alt}
        width={38}
        height={38}
        decoding="async"
        referrerPolicy="no-referrer"
        className="h-full w-full scale-[1.08] object-cover select-none"
      />
    </span>
  );
};

const MetallicAppFallbackSvg: React.FC<{ item: AppSuiteItem; dim: number; cls: string }> = ({
  item,
  dim,
  cls,
}) => {
  const uid = useId().replace(/:/g, '');

  const themes: Record<
    AppSuiteItem['iconKind'],
    {
      bgTop: string;
      bgBot: string;
      rimTop: string;
      rimBot: string;
      glow: string;
      shadow: string;
    }
  > = {
    jobready: {
      bgTop: '#1e3a8a',
      bgBot: '#030712',
      rimTop: '#e2e8f0',
      rimBot: '#1d4ed8',
      glow: '#3b82f6',
      shadow: 'shadow-[0_6px_16px_rgba(59,130,246,0.28)]',
    },
    purepdf: {
      bgTop: '#064e3b',
      bgBot: '#020617',
      rimTop: '#a7f3d0',
      rimBot: '#047857',
      glow: '#34d399',
      shadow: 'shadow-[0_6px_16px_rgba(16,185,129,0.28)]',
    },
    royalvault: {
      bgTop: '#334155',
      bgBot: '#09090b',
      rimTop: '#fde68a',
      rimBot: '#713f12',
      glow: '#f59e0b',
      shadow: 'shadow-[0_6px_16px_rgba(245,158,11,0.28)]',
    },
    digitalseva: {
      bgTop: '#064e3b',
      bgBot: '#020617',
      rimTop: '#fef08a',
      rimBot: '#92400e',
      glow: '#facc15',
      shadow: 'shadow-[0_6px_16px_rgba(250,204,21,0.26)]',
    },
    stylishfonts: {
      bgTop: '#2e1065',
      bgBot: '#020617',
      rimTop: '#67e8f9',
      rimBot: '#c084fc',
      glow: '#a855f7',
      shadow: 'shadow-[0_6px_16px_rgba(192,132,252,0.34)]',
    },
    billbook: {
      bgTop: '#1e293b',
      bgBot: '#020617',
      rimTop: '#fde68a',
      rimBot: '#38bdf8',
      glow: '#f59e0b',
      shadow: 'shadow-[0_6px_16px_rgba(245,158,11,0.24)]',
    },
    royalludo: {
      bgTop: '#4c0519',
      bgBot: '#09090b',
      rimTop: '#fda4af',
      rimBot: '#d97706',
      glow: '#fb7185',
      shadow: 'shadow-[0_6px_16px_rgba(244,63,94,0.32)]',
    },
    astrovani: {
      bgTop: '#3b0764',
      bgBot: '#020617',
      rimTop: '#fef08a',
      rimBot: '#7e22ce',
      glow: '#c084fc',
      shadow: 'shadow-[0_6px_16px_rgba(192,132,252,0.32)]',
    },
    quicktools: {
      bgTop: '#115e59',
      bgBot: '#020617',
      rimTop: '#99f6e4',
      rimBot: '#0f766e',
      glow: '#2dd4bf',
      shadow: 'shadow-[0_6px_16px_rgba(45,212,191,0.28)]',
    },
    royalguard: {
      bgTop: '#334155',
      bgBot: '#09090b',
      rimTop: '#fed7aa',
      rimBot: '#9a3412',
      glow: '#fb923c',
      shadow: 'shadow-[0_6px_16px_rgba(251,146,60,0.3)]',
    },
  };

  const t = themes[item.iconKind];

  return (
    <svg
      viewBox="0 0 48 48"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 ${t.shadow}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`spot-${uid}`} cx="32%" cy="22%" r="92%">
          <stop offset="0%" stopColor={t.glow} stopOpacity="0.48" />
          <stop offset="48%" stopColor={t.bgTop} stopOpacity="0.96" />
          <stop offset="100%" stopColor={t.bgBot} />
        </radialGradient>
        <linearGradient id={`bevel-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.rimTop} stopOpacity="0.92" />
          <stop offset="48%" stopColor="#94a3b8" stopOpacity="0.32" />
          <stop offset="100%" stopColor={t.rimBot} stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="40%" stopColor="#f59e0b" />
          <stop offset="75%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id={`steel-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="42%" stopColor="#94a3b8" />
          <stop offset="78%" stopColor="#334155" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>

      {/* Outer chamfered metallic frame */}
      <rect width="48" height="48" rx="12" fill="#050507" />
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="11"
        fill={`url(#spot-${uid})`}
        stroke={`url(#bevel-${uid})`}
        strokeWidth="2"
      />
      <rect
        x="3.5"
        y="3.5"
        width="41"
        height="41"
        rx="8.5"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.9"
      />
      <rect x="2" y="2" width="44" height="22" rx="10" fill={`url(#sheen-${uid})`} />

      {item.iconKind === 'royalludo' && (
        <g>
          {/* Ambient glow tokens in corners */}
          <circle cx="13" cy="14" r="4.8" fill="#000" fillOpacity="0.45" />
          <circle cx="13" cy="13" r="4.4" fill="#ef4444" stroke="#fecaca" strokeWidth="0.9" />
          <circle cx="11.8" cy="11.8" r="1.4" fill="#fff" fillOpacity="0.65" />

          <circle cx="35" cy="14" r="4.8" fill="#000" fillOpacity="0.45" />
          <circle cx="35" cy="13" r="4.4" fill="#10b981" stroke="#a7f3d0" strokeWidth="0.9" />
          <circle cx="33.8" cy="11.8" r="1.4" fill="#fff" fillOpacity="0.65" />

          <circle cx="13" cy="36" r="4.8" fill="#000" fillOpacity="0.45" />
          <circle cx="13" cy="35" r="4.4" fill="#38bdf8" stroke="#bae6fd" strokeWidth="0.9" />
          <circle cx="11.8" cy="33.8" r="1.4" fill="#fff" fillOpacity="0.65" />

          <circle cx="35" cy="36" r="4.8" fill="#000" fillOpacity="0.45" />
          <circle cx="35" cy="35" r="4.4" fill={`url(#gold-${uid})`} stroke="#fef9c3" strokeWidth="0.9" />
          <circle cx="33.8" cy="33.8" r="1.4" fill="#fff" fillOpacity="0.7" />

          {/* Center 3D glass die */}
          <rect x="14.5" y="15.8" width="19" height="19" rx="4.5" fill="#000" fillOpacity="0.55" />
          <rect
            x="14.5"
            y="14.5"
            width="19"
            height="19"
            rx="4.5"
            fill={`url(#steel-${uid})`}
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="1.2"
          />
          <rect x="16" y="16" width="16" height="8" rx="3" fill="#ffffff" fillOpacity="0.34" />
          <circle cx="19.8" cy="19.8" r="1.8" fill="#1e1b4b" />
          <circle cx="28.2" cy="19.8" r="1.8" fill="#1e1b4b" />
          <circle cx="24" cy="24" r="2" fill="#e11d48" />
          <circle cx="19.8" cy="28.2" r="1.8" fill="#1e1b4b" />
          <circle cx="28.2" cy="28.2" r="1.8" fill="#1e1b4b" />
        </g>
      )}

      {item.iconKind === 'astrovani' && (
        <g>
          {/* Celestial Kundli diamond chart */}
          <rect
            x="13"
            y="13"
            width="22"
            height="22"
            rx="2"
            fill="#1e1b4b"
            fillOpacity="0.55"
            stroke="#c084fc"
            strokeOpacity="0.65"
            strokeWidth="1"
            transform="rotate(45 24 24)"
          />
          <line x1="24" y1="9" x2="24" y2="39" stroke="#e9d5ff" strokeOpacity="0.32" strokeWidth="0.9" />
          <line x1="9" y1="24" x2="39" y2="24" stroke="#e9d5ff" strokeOpacity="0.32" strokeWidth="0.9" />
          {/* 3D brushed-gold crescent */}
          <path
            d="M27.6 12.2a11.8 11.8 0 1 0 8.6 19.6A9.8 9.8 0 0 1 27.6 12.2z"
            fill="#000"
            fillOpacity="0.45"
            transform="translate(0, 1.4)"
          />
          <path
            d="M27.6 12.2a11.8 11.8 0 1 0 8.6 19.6A9.8 9.8 0 0 1 27.6 12.2z"
            fill={`url(#gold-${uid})`}
            stroke="#fef9c3"
            strokeOpacity="0.8"
            strokeWidth="0.7"
          />
          {/* Celestial star glint */}
          <path
            d="M31.5 14l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"
            fill="#fef9c3"
          />
          <circle cx="15" cy="15.5" r="1.3" fill="#e9d5ff" />
          <circle cx="36" cy="36" r="1.2" fill="#f0abfc" />
        </g>
      )}

      {item.iconKind === 'quicktools' && (
        <g>
          {/* Modular 3D precision toolkit tiles */}
          <rect x="10.5" y="12" width="11.5" height="11.5" rx="3" fill="#000" fillOpacity="0.45" />
          <rect x="10.5" y="10.5" width="11.5" height="11.5" rx="3" fill={`url(#steel-${uid})`} stroke="#fff" strokeOpacity="0.5" strokeWidth="0.9" />
          <path d="M14 16.2h4.5M16.2 14v4.5" stroke="#0f766e" strokeWidth="2.1" strokeLinecap="round" />

          <rect x="26" y="12" width="11.5" height="11.5" rx="3" fill="#000" fillOpacity="0.45" />
          <rect x="26" y="10.5" width="11.5" height="11.5" rx="3" fill="#0d9488" stroke="#99f6e4" strokeWidth="1" />
          <circle cx="31.75" cy="16.25" r="3" fill="none" stroke="#ecfeff" strokeWidth="1.8" />

          <rect x="10.5" y="27.5" width="11.5" height="11.5" rx="3" fill="#000" fillOpacity="0.45" />
          <rect x="10.5" y="26" width="11.5" height="11.5" rx="3" fill="#0f766e" stroke="#5eead4" strokeWidth="1" />
          <rect x="13.5" y="29.5" width="5.5" height="1.6" rx="0.8" fill="#ccfbf1" />
          <rect x="13.5" y="32.6" width="3.8" height="1.6" rx="0.8" fill="#99f6e4" />

          <circle cx="31.75" cy="33" r="6" fill="#000" fillOpacity="0.48" />
          <circle cx="31.75" cy="31.75" r="5.9" fill={`url(#gold-${uid})`} stroke="#fef9c3" strokeWidth="0.9" />
          <circle cx="31.75" cy="31.75" r="2.2" fill="#042f2e" />
        </g>
      )}

      {item.iconKind === 'royalguard' && (
        <g>
          {/* Armored shield base */}
          <path
            d="M24 8.5L36.5 14v10c0 8.5-5.3 14.3-12.5 17-7.2-2.7-12.5-8.5-12.5-17V14L24 8.5z"
            fill="#000"
            fillOpacity="0.52"
            transform="translate(0, 1.4)"
          />
          <path
            d="M24 8.5L36.5 14v10c0 8.5-5.3 14.3-12.5 17-7.2-2.7-12.5-8.5-12.5-17V14L24 8.5z"
            fill={`url(#steel-${uid})`}
            stroke="#fb923c"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />
          {/* Inner dark titanium face */}
          <path
            d="M24 11.4l9.6 4.2v8.1c0 6.5-4 11-9.6 13.2-5.6-2.2-9.6-6.7-9.6-13.2v-8.1L24 11.4z"
            fill="#0f172a"
            fillOpacity="0.92"
          />
          {/* Padlock shackle */}
          <path
            d="M20 22v-3.2c0-2.3 1.8-4.1 4-4.1s4 1.8 4 4.1V22"
            fill="none"
            stroke={`url(#steel-${uid})`}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Padlock body */}
          <rect
            x="17.5"
            y="21.5"
            width="13"
            height="10.5"
            rx="2.6"
            fill={`url(#gold-${uid})`}
            stroke="#fef3c7"
            strokeWidth="0.9"
          />
          <circle cx="24" cy="26" r="1.65" fill="#1c1917" />
          <rect x="23.2" y="26.5" width="1.6" height="2.8" rx="0.8" fill="#1c1917" />
        </g>
      )}

      {/* Fallbacks for the 6 photo-rendered Live apps (used only if an img fails to load) */}
      {item.iconKind === 'jobready' && (
        <g>
          <rect x="13" y="9.5" width="21" height="28" rx="3.5" fill={`url(#steel-${uid})`} stroke="#fff" strokeWidth="0.8" />
          <rect x="16.5" y="15" width="14" height="2" rx="1" fill="#1e3a8a" />
          <rect x="16.5" y="20" width="10" height="2" rx="1" fill="#334155" />
          <path d="M22 25l8-11 4 4-11 8-4 2 3-3z" fill={`url(#gold-${uid})`} />
        </g>
      )}
      {item.iconKind === 'purepdf' && (
        <g>
          <path d="M14 9h14l6 6v23H14V9z" fill="#cbd5e1" fillOpacity="0.88" stroke="#ecfdf5" strokeWidth="1" />
          <rect x="8" y="22.5" width="32" height="3" rx="1.5" fill="#10b981" />
          <rect x="8" y="23.2" width="32" height="1.2" rx="0.6" fill="#d1fae5" />
        </g>
      )}
      {item.iconKind === 'royalvault' && (
        <g>
          <circle cx="24" cy="20" r="9.5" fill={`url(#gold-${uid})`} stroke="#fef9c3" strokeWidth="1" />
          <circle cx="24" cy="20" r="5" fill="#1e293b" stroke="#fde68a" strokeWidth="1" />
          <rect x="18" y="32" width="12" height="7" rx="1.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1" />
        </g>
      )}
      {item.iconKind === 'digitalseva' && (
        <g>
          <path
            d="M24 9l12 5.5v10c0 8-5 13-12 15.5-7-2.5-12-7.5-12-15.5v-10L24 9z"
            fill={`url(#gold-${uid})`}
            stroke="#fef9c3"
            strokeWidth="1"
          />
          <rect x="18.5" y="18.5" width="11" height="11" rx="2" fill="#064e3b" stroke="#fde68a" strokeWidth="1" />
        </g>
      )}
      {item.iconKind === 'stylishfonts' && (
        <g>
          <circle cx="24" cy="24" r="12" fill="none" stroke={`url(#bevel-${uid})`} strokeWidth="2.8" />
          <path d="M24 12l5 12-5 12-5-12 5-12z" fill={`url(#steel-${uid})`} />
        </g>
      )}
      {item.iconKind === 'billbook' && (
        <g>
          <rect x="13" y="10" width="22" height="28" rx="3" fill="#92400e" stroke="#fde68a" strokeWidth="1.2" />
          <rect x="29" y="21" width="7" height="6" rx="1.5" fill={`url(#gold-${uid})`} />
        </g>
      )}
    </svg>
  );
};

export const AppSuiteIcon: React.FC<{ item: AppSuiteItem; size?: 'sm' | 'md' | 'lg' }> = ({
  item,
  size = 'lg',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const dim = size === 'lg' ? 44 : size === 'md' ? 38 : 34;
  const cls =
    size === 'lg'
      ? 'h-11 w-11 rounded-xl'
      : size === 'md'
      ? 'h-[38px] w-[38px] rounded-[10px]'
      : 'h-[34px] w-[34px] rounded-lg';
  const photoSrc = PHOTO_APP_LOGOS[item.iconKind];

  if (photoSrc && !imgFailed) {
    return (
      <span
        className={`relative inline-flex ${cls} shrink-0 items-center justify-center overflow-hidden bg-black shadow-[0_6px_16px_rgba(0,0,0,0.75)] ring-1 ring-white/20`}
      >
        <img
          src={photoSrc}
          alt={item.name}
          width={dim}
          height={dim}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full scale-[1.2] object-cover select-none"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/20"
        />
      </span>
    );
  }

  return <MetallicAppFallbackSvg item={item} dim={dim} cls={cls} />;
};
