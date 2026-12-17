import React from 'react';

export const Glossy3DRREmblem: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const dim = size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-24 w-24' : 'h-16 w-16';
  return (
    <div className={`relative flex ${dim} shrink-0 items-center justify-center`}>
      {/* Outer Tilted Neon Orbital Halo Ring (counter-rotating) */}
      <div className="absolute inset-[-4px] rounded-full border border-cyan-400/50 bg-transparent rr-spin-halo pointer-events-none shadow-[0_0_12px_rgba(6,182,212,0.35)]" />
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400/30 via-pink-500/30 to-purple-600/30 p-0.5 shadow-lg">
        {/* 3D Spinning Coin Container */}
        <div className="relative h-full w-full rr-spin-3d-coin flex items-center justify-center">
          {/* Front Face */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full border border-amber-300/70 bg-gradient-to-br from-zinc-950 via-purple-950 to-zinc-950 shadow-inner"
            style={{ backfaceVisibility: 'hidden', transform: 'translateZ(4px)' }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/50 via-white/10 to-transparent"
            />
            <div className="pointer-events-none absolute inset-0 rounded-full border border-cyan-400/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]" />
            <span
              className="relative font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-amber-200 via-cyan-400 to-purple-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              style={{ fontSize: size === 'sm' ? '12px' : size === 'lg' ? '26px' : '17px' }}
            >
              RR
            </span>
          </div>

          {/* Back Face */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full border border-amber-300/70 bg-gradient-to-br from-zinc-950 via-purple-950 to-zinc-950 shadow-inner"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg) translateZ(4px)' }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/50 via-white/10 to-transparent"
            />
            <div className="pointer-events-none absolute inset-0 rounded-full border border-cyan-400/40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]" />
            <span
              className="relative font-display font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-amber-200 via-cyan-400 to-purple-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              style={{ fontSize: size === 'sm' ? '12px' : size === 'lg' ? '26px' : '17px' }}
            >
              RR
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
