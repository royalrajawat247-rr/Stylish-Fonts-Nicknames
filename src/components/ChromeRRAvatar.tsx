import React, { useId } from 'react';
import { isValidLocalAvatarDataUrl } from '../utils/instaProfilePreview';

interface ChromeRRAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  customAvatarUrl?: string | null;
  alt?: string;
}

export const ChromeRRAvatar: React.FC<ChromeRRAvatarProps> = ({
  size = 'lg',
  customAvatarUrl = null,
  alt = 'RR Tech Labs',
}) => {
  const uid = useId().replace(/:/g, '');
  const ringDim =
    size === 'sm' ? 'h-9 w-9 p-[2px]' : size === 'md' ? 'h-14 w-14 p-[2.5px]' : 'h-[76px] w-[76px] p-[3px]';
  const showCustom = isValidLocalAvatarDataUrl(customAvatarUrl);

  return (
    <div
      className={`relative shrink-0 rounded-full shadow-[0_0_18px_rgba(56,189,248,0.22),0_0_24px_rgba(192,132,252,0.2)] ${ringDim}`}
      style={{
        background:
          'conic-gradient(from 215deg, #38bdf8 0deg, #c084fc 105deg, #fb923c 205deg, #34d399 295deg, #38bdf8 360deg)',
      }}
    >
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-black bg-[#000000]">
        {showCustom && customAvatarUrl ? (
          <img
            src={customAvatarUrl}
            alt={alt}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full"
            aria-hidden="true"
            role="img"
          >
            <defs>
              <radialGradient id={`bg-${uid}`} cx="50%" cy="32%" r="72%">
                <stop offset="0%" stopColor="#1c2333" />
                <stop offset="48%" stopColor="#07080d" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <linearGradient id={`chrome-face-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="20%" stopColor="#dce8f8" />
                <stop offset="44%" stopColor="#7a8ca8" />
                <stop offset="52%" stopColor="#f8fbff" />
                <stop offset="76%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
              <linearGradient id={`chrome-side-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
              <linearGradient id={`chrome-bevel-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#c084fc" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id={`gloss-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#ffffff" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Pure AMOLED obsidian interior */}
            <circle cx="50" cy="50" r="50" fill={`url(#bg-${uid})`} />
            <circle
              cx="50"
              cy="50"
              r="45.5"
              fill="none"
              stroke={`url(#chrome-bevel-${uid})`}
              strokeOpacity="0.28"
              strokeWidth="0.9"
            />

            {/* Subtle top glass sheen */}
            <ellipse cx="50" cy="24" rx="34" ry="18" fill={`url(#gloss-${uid})`} />

            {/* Ambient rim halo behind chrome RR */}
            <ellipse
              cx="50"
              cy="46"
              rx="28"
              ry="16"
              fill="#38bdf8"
              opacity="0.14"
            />

            {/* Extruded 3D depth shadow for RR */}
            <text
              x="51.8"
              y="55.5"
              textAnchor="middle"
              fill="#020307"
              stroke="#020307"
              strokeWidth="2.4"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontWeight="900"
              fontSize="37"
              letterSpacing="-2.4"
            >
              RR
            </text>
            <text
              x="50.9"
              y="54.2"
              textAnchor="middle"
              fill={`url(#chrome-side-${uid})`}
              opacity="0.78"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontWeight="900"
              fontSize="37"
              letterSpacing="-2.4"
            >
              RR
            </text>

            {/* Main polished metallic-chrome RR front face */}
            <text
              x="50"
              y="52.6"
              textAnchor="middle"
              fill={`url(#chrome-face-${uid})`}
              stroke="#f8fafc"
              strokeWidth="0.45"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontWeight="900"
              fontSize="37"
              letterSpacing="-2.4"
            >
              RR
            </text>

            {/* Tiny specular glint across top shoulder of R */}
            <line
              x1="28"
              y1="30"
              x2="42"
              y2="30"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.82"
            />
            <circle cx="71" cy="31" r="1.4" fill="#ffffff" opacity="0.9" />

            {/* Subtle metallic divider rule */}
            <line
              x1="24"
              y1="61.5"
              x2="76"
              y2="61.5"
              stroke={`url(#chrome-bevel-${uid})`}
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.72"
            />

            {/* Caption underneath on Pure AMOLED Black */}
            <text
              x="50"
              y="72.5"
              textAnchor="middle"
              fill="#e2e8f0"
              fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
              fontWeight="800"
              fontSize="7.8"
              letterSpacing="1.35"
            >
              RR TECH LABS
            </text>
          </svg>
        )}
      </div>
    </div>
  );
};
