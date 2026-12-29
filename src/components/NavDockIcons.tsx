import React, { useId } from 'react';
import type { MainTab } from '../types';

interface NavDockIconProps {
  kind: MainTab;
  active: boolean;
}

export const NavDockIcon: React.FC<NavDockIconProps> = ({ kind, active }) => {
  const uid = useId().replace(/:/g, '');
  const size = 28;
  const glowCls = active ? 'scale-105 opacity-100' : 'opacity-90';

  if (kind === 'fonts') {
    // 3D brushed-chrome & cyan typography "T" emblem
    return (
      <svg
        viewBox="0 0 40 40"
        width={size}
        height={size}
        aria-hidden="true"
        className={`h-7 w-7 shrink-0 rounded-[9px] transition-transform duration-200 ${glowCls} ${
          active
            ? 'shadow-[0_0_14px_rgba(56,189,248,0.55),0_4px_10px_rgba(0,0,0,0.65)]'
            : 'shadow-[0_4px_10px_rgba(0,0,0,0.6)]'
        }`}
      >
        <defs>
          <radialGradient id={`fnBg-${uid}`} cx="32%" cy="24%" r="95%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
            <stop offset="52%" stopColor="#0c4a6e" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#04070f" />
          </radialGradient>
          <linearGradient id={`fnRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <linearGradient id={`fnChrome-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="38%" stopColor="#bae6fd" />
            <stop offset="72%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="#04060b" />
        <rect x="1" y="1" width="38" height="38" rx="9" fill={`url(#fnBg-${uid})`} stroke={`url(#fnRim-${uid})`} strokeWidth="1.5" />
        <rect x="2.5" y="2.5" width="35" height="16" rx="7" fill="#ffffff" fillOpacity="0.14" />
        {/* Drop shadow */}
        <path
          d="M11 12.2h18v4.2h-6.6V30h-4.8V16.4H11v-4.2z"
          fill="#020617"
          fillOpacity="0.7"
          transform="translate(0, 1.8)"
        />
        {/* 3D brushed-chrome "T" */}
        <path
          d="M11 11h18v4.2h-6.6V29h-4.8V15.2H11V11z"
          fill={`url(#fnChrome-${uid})`}
          stroke="#e0f2fe"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <rect x="12" y="11.8" width="16" height="1.2" rx="0.6" fill="#ffffff" fillOpacity="0.85" />
        <circle cx="29.5" cy="10.2" r="1.4" fill="#38bdf8" />
      </svg>
    );
  }

  if (kind === 'nicknames') {
    // 3D neon-purple & gold sparkling crown/star emblem
    return (
      <svg
        viewBox="0 0 40 40"
        width={size}
        height={size}
        aria-hidden="true"
        className={`h-7 w-7 shrink-0 rounded-[9px] transition-transform duration-200 ${glowCls} ${
          active
            ? 'shadow-[0_0_14px_rgba(192,132,252,0.58),0_4px_10px_rgba(0,0,0,0.65)]'
            : 'shadow-[0_4px_10px_rgba(0,0,0,0.6)]'
        }`}
      >
        <defs>
          <radialGradient id={`nkBg-${uid}`} cx="32%" cy="24%" r="95%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.52" />
            <stop offset="52%" stopColor="#4c1d95" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#070410" />
          </radialGradient>
          <linearGradient id={`nkRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5d0fe" />
            <stop offset="50%" stopColor="#c084fc" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id={`nkGold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="40%" stopColor="#fbbf24" />
            <stop offset="78%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="#06040c" />
        <rect x="1" y="1" width="38" height="38" rx="9" fill={`url(#nkBg-${uid})`} stroke={`url(#nkRim-${uid})`} strokeWidth="1.5" />
        <rect x="2.5" y="2.5" width="35" height="16" rx="7" fill="#ffffff" fillOpacity="0.14" />
        {/* Shadow */}
        <path
          d="M9.5 26.8L8 15.5l6.8 5.2L20 11.8l5.2 8.9 6.8-5.2-1.5 11.3H9.5z"
          fill="#020617"
          fillOpacity="0.65"
          transform="translate(0, 1.8)"
        />
        {/* 3D brushed-gold crown */}
        <path
          d="M9.5 25.5L8 14.2l6.8 5.2L20 10.5l5.2 8.9 6.8-5.2-1.5 11.3H9.5z"
          fill={`url(#nkGold-${uid})`}
          stroke="#fef9c3"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
        <rect x="10.2" y="26.5" width="19.6" height="3" rx="1.5" fill={`url(#nkGold-${uid})`} stroke="#fef3c7" strokeWidth="0.55" />
        <circle cx="20" cy="22.8" r="1.8" fill="#c084fc" stroke="#ffffff" strokeWidth="0.6" />
        {/* Sparkle star */}
        <path d="M30.5 7.5l0.9 2.3 2.3 0.9-2.3 0.9-0.9 2.3-0.9-2.3-2.3-0.9 2.3-0.9z" fill="#fef9c3" />
      </svg>
    );
  }

  if (kind === 'tools') {
    // 3D emerald & titanium precision studio bookmark/toolkit emblem
    return (
      <svg
        viewBox="0 0 40 40"
        width={size}
        height={size}
        aria-hidden="true"
        className={`h-7 w-7 shrink-0 rounded-[9px] transition-transform duration-200 ${glowCls} ${
          active
            ? 'shadow-[0_0_14px_rgba(52,211,153,0.56),0_4px_10px_rgba(0,0,0,0.65)]'
            : 'shadow-[0_4px_10px_rgba(0,0,0,0.6)]'
        }`}
      >
        <defs>
          <radialGradient id={`tlBg-${uid}`} cx="32%" cy="24%" r="95%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.48" />
            <stop offset="52%" stopColor="#065f46" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#030a08" />
          </radialGradient>
          <linearGradient id={`tlRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="50%" stopColor="#34d399" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id={`tlMetal-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="45%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id={`tlEm-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="55%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="#030907" />
        <rect x="1" y="1" width="38" height="38" rx="9" fill={`url(#tlBg-${uid})`} stroke={`url(#tlRim-${uid})`} strokeWidth="1.5" />
        <rect x="2.5" y="2.5" width="35" height="16" rx="7" fill="#ffffff" fillOpacity="0.14" />
        {/* Back titanium plate */}
        <rect x="10.5" y="10.5" width="19" height="20" rx="4" fill={`url(#tlMetal-${uid})`} stroke="#e2e8f0" strokeOpacity="0.65" strokeWidth="0.7" />
        {/* Inner shadow + emerald bookmark ribbon */}
        <path
          d="M14 10h12a1.5 1.5 0 0 1 1.5 1.5v19l-7.5-4.8-7.5 4.8v-19A1.5 1.5 0 0 1 14 10z"
          fill="#022c22"
          fillOpacity="0.55"
          transform="translate(0, 1.5)"
        />
        <path
          d="M14 9h12a1.5 1.5 0 0 1 1.5 1.5v19l-7.5-4.8-7.5 4.8v-19A1.5 1.5 0 0 1 14 9z"
          fill={`url(#tlEm-${uid})`}
          stroke="#d1fae5"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <rect x="14.5" y="11" width="11" height="2" rx="1" fill="#ecfdf5" fillOpacity="0.72" />
        <circle cx="20" cy="18.2" r="2.2" fill="#022c22" fillOpacity="0.45" />
        <circle cx="20" cy="18" r="1.2" fill="#ecfdf5" />
      </svg>
    );
  }

  // "settings" — 3D machined metallic-gold & violet gear emblem
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden="true"
      className={`h-7 w-7 shrink-0 rounded-[9px] transition-transform duration-200 ${glowCls} ${
        active
          ? 'shadow-[0_0_14px_rgba(251,146,60,0.58),0_4px_10px_rgba(0,0,0,0.65)]'
          : 'shadow-[0_4px_10px_rgba(0,0,0,0.6)]'
      }`}
    >
      <defs>
        <radialGradient id={`stBg-${uid}`} cx="32%" cy="24%" r="95%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.48" />
          <stop offset="52%" stopColor="#3b0764" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#07040e" />
        </radialGradient>
        <linearGradient id={`stRim-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#c084fc" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
        <linearGradient id={`stGold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="38%" stopColor="#f59e0b" />
          <stop offset="72%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="#06040b" />
      <rect x="1" y="1" width="38" height="38" rx="9" fill={`url(#stBg-${uid})`} stroke={`url(#stRim-${uid})`} strokeWidth="1.5" />
      <rect x="2.5" y="2.5" width="35" height="16" rx="7" fill="#ffffff" fillOpacity="0.14" />
      {/* Gear shadow */}
      <g transform="translate(20, 21.5)" fill="#020617" fillOpacity="0.68">
        <path d="M-2.4-11.2h4.8l.9 2.9a8 8 0 0 1 2.2.9l2.6-1.5 3.4 3.4-1.5 2.6a8 8 0 0 1 .9 2.2l2.9.9v4.8l-2.9.9a8 8 0 0 1-.9 2.2l1.5 2.6-3.4 3.4-2.6-1.5a8 8 0 0 1-2.2.9l-.9 2.9h-4.8l-.9-2.9a8 8 0 0 1-2.2-.9l-2.6 1.5-3.4-3.4 1.5-2.6a8 8 0 0 1-.9-2.2l-2.9-.9v-4.8l2.9-.9a8 8 0 0 1 .9-2.2l-1.5-2.6 3.4-3.4 2.6 1.5a8 8 0 0 1 2.2-.9l.9-2.9z" />
      </g>
      {/* 3D machined metallic-gold gear */}
      <g transform="translate(20, 20)">
        <path
          d="M-2.4-11.2h4.8l.9 2.9a8 8 0 0 1 2.2.9l2.6-1.5 3.4 3.4-1.5 2.6a8 8 0 0 1 .9 2.2l2.9.9v4.8l-2.9.9a8 8 0 0 1-.9 2.2l1.5 2.6-3.4 3.4-2.6-1.5a8 8 0 0 1-2.2.9l-.9 2.9h-4.8l-.9-2.9a8 8 0 0 1-2.2-.9l-2.6 1.5-3.4-3.4 1.5-2.6a8 8 0 0 1-.9-2.2l-2.9-.9v-4.8l2.9-.9a8 8 0 0 1 .9-2.2l-1.5-2.6 3.4-3.4 2.6 1.5a8 8 0 0 1 2.2-.9l.9-2.9z"
          fill={`url(#stGold-${uid})`}
          stroke="#fef9c3"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <circle r="4.8" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.2" />
        <circle r="2.2" fill="#e9d5ff" fillOpacity="0.9" />
      </g>
    </svg>
  );
};
