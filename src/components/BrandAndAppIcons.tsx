import React, { useState } from 'react';
import type { AppSuiteItem } from '../data/appSuite';

export const GlossyInstagramIcon: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const dim = size === 'lg' ? 40 : 32;
  const cls = size === 'lg' ? 'h-10 w-10 rounded-xl' : 'h-8 w-8 rounded-lg';
  return (
    <svg
      viewBox="0 0 48 48"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 shadow-sm`}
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
  const dim = size === 'lg' ? 40 : 32;
  const cls = size === 'lg' ? 'h-10 w-10 rounded-xl' : 'h-8 w-8 rounded-lg';
  return (
    <svg
      viewBox="0 0 48 48"
      width={dim}
      height={dim}
      className={`${cls} shrink-0 shadow-sm`}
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
  size = 'sm',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const dim = size === 'lg' ? 48 : 32;
  const svgDim = size === 'lg' ? 28 : 20;
  const sizeCls = size === 'lg' ? 'h-12 w-12 rounded-xl' : 'h-8 w-8 rounded-lg';
  const svgCls = size === 'lg' ? 'h-7 w-7' : 'h-5 w-5';

  if (item.imageSrc && !imgFailed) {
    return (
      <img
        src={item.imageSrc}
        alt={item.name}
        width={dim}
        height={dim}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${sizeCls} shrink-0 object-cover border border-slate-200/80 dark:border-white/15 shadow-sm`}
      />
    );
  }

  if (item.customSvgKind === 'portfolio') {
    return (
      <div
        className={`flex ${sizeCls} shrink-0 items-center justify-center bg-gradient-to-br from-amber-500 via-purple-600 to-indigo-900 shadow-sm border border-white/15`}
      >
        <svg viewBox="0 0 40 40" width={svgDim} height={svgDim} className={svgCls} aria-hidden="true">
          <rect x="6" y="6" width="28" height="28" rx="8" fill="none" stroke="#fde047" strokeWidth="2.4" />
          <text
            x="20"
            y="25"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="14"
            fontWeight="900"
            fontFamily="system-ui, sans-serif"
          >
            RR
          </text>
        </svg>
      </div>
    );
  }

  if (item.customSvgKind === 'musiamp') {
    return (
      <div
        className={`flex ${sizeCls} shrink-0 items-center justify-center bg-gradient-to-br from-fuchsia-600 via-purple-700 to-cyan-600 shadow-sm border border-white/15`}
      >
        <svg viewBox="0 0 40 40" width={svgDim} height={svgDim} className={svgCls} aria-hidden="true">
          <circle cx="15" cy="27" r="4.5" fill="#ffffff" />
          <circle cx="27" cy="24" r="4.5" fill="#a5f3fc" />
          <path d="M18.5 27V12l12-2.5V24" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  if (item.customSvgKind === 'quicktools') {
    return (
      <div
        className={`flex ${sizeCls} shrink-0 items-center justify-center bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 shadow-sm border border-white/15`}
      >
        <svg viewBox="0 0 40 40" width={svgDim} height={svgDim} className={svgCls} aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="3" fill="#ffffff" />
          <rect x="22" y="6" width="12" height="12" rx="3" fill="#a7f3d0" />
          <rect x="6" y="22" width="12" height="12" rx="3" fill="#a7f3d0" />
          <circle cx="28" cy="28" r="6" fill="#fde047" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`flex ${sizeCls} shrink-0 items-center justify-center bg-gradient-to-br from-slate-800 via-indigo-950 to-purple-950 shadow-sm border border-white/15`}
    >
      <svg viewBox="0 0 40 40" width={svgDim} height={svgDim} className={svgCls} aria-hidden="true">
        <path
          d="M20 5L32 10V19C32 27.5 26.8 33.6 20 36C13.2 33.6 8 27.5 8 19V10L20 5Z"
          fill="#f97316"
          fillOpacity="0.95"
        />
        <rect x="15" y="18" width="10" height="8" rx="2" fill="#ffffff" />
        <path
          d="M17 18V15C17 13.3 18.3 12 20 12C21.7 12 23 13.3 23 15V18"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.2"
        />
      </svg>
    </div>
  );
};
