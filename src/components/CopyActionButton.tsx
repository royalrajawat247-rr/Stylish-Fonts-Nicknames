import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Language } from '../types';

interface NeonParticle {
  id: number;
  dx: number;
  dy: number;
  color: string;
  delay: number;
}

interface CopyActionButtonProps {
  lang: Language;
  copied: boolean;
  ariaLabel: string;
  testId?: string;
  onCopy: () => void;
}

export const CopyActionButton: React.FC<CopyActionButtonProps> = ({
  lang,
  copied,
  ariaLabel,
  testId,
  onCopy,
}) => {
  const [particles, setParticles] = useState<NeonParticle[]>([]);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (copied) {
      const colors = ['#38BDF8', '#C084FC', '#FB923C', '#34D399', '#10B981'];
      const newParticles: NeonParticle[] = [];
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
        const dist = 22 + Math.random() * 32;
        newParticles.push({
          id: nextIdRef.current++,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          color: colors[i % colors.length],
          delay: i * 12,
        });
      }
      setParticles(newParticles);
      const timer = window.setTimeout(() => setParticles([]), 700);
      return () => window.clearTimeout(timer);
    }
  }, [copied]);

  const triggerMicroInteraction = (_event: React.MouseEvent<HTMLButtonElement>) => {
    onCopy();
  };

  return (
    <button
      type="button"
      data-testid={testId}
      data-copied={copied ? 'true' : 'false'}
      onClick={triggerMicroInteraction}
      aria-label={ariaLabel}
      className={`rr-copy-btn relative inline-flex h-10 min-w-[72px] shrink-0 items-center justify-center gap-1 overflow-visible rounded-lg px-2.5 text-xs font-bold text-white shadow-sm transition-all active:scale-[0.95] ${
        copied
          ? 'bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 shadow-[0_0_20px_rgba(52,211,153,0.65)]'
          : 'bg-orange-600 hover:bg-orange-500'
      }`}
    >
      {/* Dynamic Neon Particle Burst */}
      {copied &&
        particles.map((p) => (
          <span
            key={p.id}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full pointer-events-none z-20 animate-neon-burst"
            style={
              {
                '--tw-dx': `${p.dx}px`,
                '--tw-dy': `${p.dy}px`,
                backgroundColor: p.color,
                boxShadow: `0 0 10px ${p.color}`,
                animationDelay: `${p.delay}ms`,
              } as React.CSSProperties
            }
          />
        ))}

      <span className="relative z-[1] inline-flex items-center gap-1 whitespace-nowrap">
        {copied ? (
          <>
            <Check width={14} height={14} className="h-3.5 w-3.5 animate-bounce text-white" />
            <span>{lang === 'en' ? 'Copied' : 'कॉपी'}</span>
          </>
        ) : (
          <>
            <Copy width={14} height={14} className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Copy' : 'कॉपी'}</span>
          </>
        )}
      </span>
    </button>
  );
};
