import React from 'react';
import type { AppSuiteItem } from '../data/appSuite';

export const GlossyInstagramIcon: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const dim = size === 'lg' ? 44 : 32;
  const cls = size === 'lg' ? 'h-11 w-11 rounded-xl' : 'h-8 w-8 rounded-lg';
  return (
    <svg
      viewBox="0 0 48 48"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 shadow-md`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="10%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="65%" stopColor="#d6249f" />
          <stop offset="92%" stopColor="#285AEB" />
        </radialGradient>
        <linearGradient id="igGloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#igGrad)" />
      <rect width="48" height="24" rx="12" fill="url(#igGloss)" />
      <rect x="11" y="11" width="26" height="26" rx="7.5" fill="none" stroke="#fff" strokeWidth="2.8" />
      <circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" strokeWidth="2.8" />
      <circle cx="32.2" cy="15.8" r="1.8" fill="#fff" />
    </svg>
  );
};

export const GlossyTelegramIcon: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const dim = size === 'lg' ? 44 : 32;
  const cls = size === 'lg' ? 'h-11 w-11 rounded-xl' : 'h-8 w-8 rounded-lg';
  return (
    <svg
      viewBox="0 0 48 48"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 shadow-md`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#37aee2" />
          <stop offset="100%" stopColor="#1e96c8" />
        </linearGradient>
        <linearGradient id="tgGloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#tgGrad)" />
      <rect width="48" height="24" rx="12" fill="url(#tgGloss)" />
      <path
        d="M35.5 14.3L11.8 23.4c-1.6.6-1.6 1.5-.3 1.9l6.1 1.9 14.1-8.9c.7-.4 1.3-.2.8.3L21.1 28.9l-.4 6.3c.6 0 .9-.3 1.2-.6l3-2.9 6.2 4.6c1.1.6 2 .3 2.3-1.1l4.1-19.3c.4-1.7-.7-2.4-2-1.6z"
        fill="#ffffff"
      />
    </svg>
  );
};

export const AppSuiteIcon: React.FC<{ item: AppSuiteItem; size?: 'sm' | 'lg' }> = ({
  item,
  size = 'lg',
}) => {
  const dim = size === 'lg' ? 44 : 34;
  const cls = size === 'lg' ? 'h-11 w-11 rounded-xl' : 'h-8.5 w-8.5 rounded-lg';

  const palettes: Record<
    AppSuiteItem['iconKind'],
    { c1: string; c2: string; accent: string }
  > = {
    jobready: { c1: '#2563eb', c2: '#0f172a', accent: '#60a5fa' },
    purepdf: { c1: '#dc2626', c2: '#450a0a', accent: '#fca5a5' },
    royalvault: { c1: '#d97706', c2: '#1e1b4b', accent: '#fde047' },
    digitalseva: { c1: '#059669', c2: '#022c22', accent: '#6ee7b7' },
    billbook: { c1: '#0284c7', c2: '#082f49', accent: '#38bdf8' },
    royalludo: { c1: '#e11d48', c2: '#31102f', accent: '#fbbf24' },
    astrovani: { c1: '#7c3aed', c2: '#1e1b4b', accent: '#f0abfc' },
    quicktools: { c1: '#0d9488', c2: '#042f2e', accent: '#5eead4' },
    royalguard: { c1: '#ea580c', c2: '#1e1b4b', accent: '#fdba74' },
  };

  const pal = palettes[item.iconKind];
  const gradId = `suite-g-${item.id}`;
  const glossId = `suite-gl-${item.id}`;

  return (
    <svg
      viewBox="0 0 44 44"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 border border-white/20 shadow-[0_6px_14px_rgba(0,0,0,0.5)]`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pal.c1} />
          <stop offset="100%" stopColor={pal.c2} />
        </linearGradient>
        <linearGradient id={glossId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="44" height="44" rx="11" fill={`url(#${gradId})`} />
      <rect width="44" height="22" rx="11" fill={`url(#${glossId})`} />
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="10"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />

      {item.iconKind === 'jobready' && (
        <g>
          <rect x="12" y="9" width="20" height="26" rx="3" fill="#ffffff" fillOpacity="0.95" />
          <circle cx="18" cy="16" r="3" fill={pal.c1} />
          <rect x="23" y="14" width="6" height="2" rx="1" fill="#64748b" />
          <rect x="23" y="17.5" width="5" height="1.5" rx="0.75" fill="#94a3b8" />
          <rect x="15" y="23" width="14" height="2" rx="1" fill={pal.c1} />
          <rect x="15" y="27" width="11" height="2" rx="1" fill="#64748b" />
        </g>
      )}

      {item.iconKind === 'purepdf' && (
        <g>
          <path d="M13 9h12l6 6v20H13V9z" fill="#ffffff" fillOpacity="0.95" />
          <path d="M25 9v6h6" fill={pal.accent} />
          <rect x="10" y="20" width="24" height="3" rx="1.5" fill="#ef4444" />
          <text x="22" y="31" textAnchor="middle" fill="#991b1b" fontSize="8" fontWeight="900">
            PDF
          </text>
        </g>
      )}

      {item.iconKind === 'royalvault' && (
        <g>
          <rect x="11" y="11" width="22" height="22" rx="5" fill="#0f172a" stroke="#fde047" strokeWidth="2" />
          <circle cx="22" cy="22" r="6" fill="none" stroke="#fde047" strokeWidth="2.2" />
          <circle cx="22" cy="22" r="2.2" fill="#ffffff" />
          <line x1="22" y1="14" x2="22" y2="17" stroke="#fde047" strokeWidth="2" />
          <line x1="22" y1="27" x2="22" y2="30" stroke="#fde047" strokeWidth="2" />
        </g>
      )}

      {item.iconKind === 'digitalseva' && (
        <g>
          <circle cx="22" cy="22" r="11" fill="#ffffff" fillOpacity="0.92" />
          <circle cx="22" cy="22" r="4" fill="#1d4ed8" />
          <path d="M14 14l16 16M30 14L14 30" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {item.iconKind === 'billbook' && (
        <g>
          <rect x="12" y="10" width="20" height="24" rx="3" fill="#ffffff" fillOpacity="0.95" />
          <rect x="15" y="14" width="14" height="2.4" rx="1" fill="#0284c7" />
          <rect x="15" y="19" width="9" height="2" rx="1" fill="#64748b" />
          <rect x="15" y="24" width="14" height="2" rx="1" fill="#0ea5e9" />
          <text x="27" y="31" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="900">
            ₹
          </text>
        </g>
      )}

      {item.iconKind === 'royalludo' && (
        <g>
          <rect x="10" y="10" width="10" height="10" rx="2.5" fill="#ef4444" />
          <rect x="24" y="10" width="10" height="10" rx="2.5" fill="#22c55e" />
          <rect x="10" y="24" width="10" height="10" rx="2.5" fill="#3b82f6" />
          <rect x="24" y="24" width="10" height="10" rx="2.5" fill="#eab308" />
          <circle cx="22" cy="22" r="4" fill="#ffffff" />
        </g>
      )}

      {item.iconKind === 'astrovani' && (
        <g>
          <path
            d="M26 11a11 11 0 1 0 8 18.5A9 9 0 0 1 26 11z"
            fill="#fde047"
          />
          <circle cx="29" cy="15" r="2.2" fill="#f0abfc" />
          <circle cx="15" cy="16" r="1.4" fill="#ffffff" />
        </g>
      )}

      {item.iconKind === 'quicktools' && (
        <g>
          <rect x="11" y="11" width="9" height="9" rx="2.5" fill="#ffffff" />
          <rect x="24" y="11" width="9" height="9" rx="2.5" fill="#99f6e4" />
          <rect x="11" y="24" width="9" height="9" rx="2.5" fill="#99f6e4" />
          <circle cx="28.5" cy="28.5" r="4.5" fill="#fde047" />
        </g>
      )}

      {item.iconKind === 'royalguard' && (
        <g>
          <path
            d="M22 8L33 13V22C33 29.5 28.2 34.8 22 37C15.8 34.8 11 29.5 11 22V13L22 8Z"
            fill="#fb923c"
          />
          <rect x="17" y="20" width="10" height="8" rx="2" fill="#ffffff" />
          <path
            d="M19 20V17C19 15.3 20.3 14 22 14C23.7 14 25 15.3 25 17V20"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.2"
          />
        </g>
      )}
    </svg>
  );
};
