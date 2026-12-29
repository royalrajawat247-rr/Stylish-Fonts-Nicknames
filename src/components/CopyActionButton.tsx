import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Language } from '../types';

interface RippleWave {
  id: number;
  x: number;
  y: number;
  size: number;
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
  const [ripples, setRipples] = useState<RippleWave[]>([]);
  const [popPulse, setPopPulse] = useState(0);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current) {
        window.clearTimeout(timer);
      }
      timersRef.current = [];
    };
  }, []);

  const triggerMicroInteraction = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const isKeyboard = event.clientX === 0 && event.clientY === 0;
    const x = isKeyboard ? rect.width / 2 : event.clientX - rect.left;
    const y = isKeyboard ? rect.height / 2 : event.clientY - rect.top;
    const size = Math.max(rect.width, rect.height) * 1.45;
    const id = nextIdRef.current++;

    setRipples((prev) => [...prev.slice(-2), { id, x, y, size }]);
    setPopPulse(id);

    const rippleTimer = window.setTimeout(() => {
      setRipples((prev) => prev.filter((wave) => wave.id !== id));
    }, 520);
    const popTimer = window.setTimeout(() => {
      setPopPulse((curr) => (curr === id ? 0 : curr));
    }, 340);
    timersRef.current.push(rippleTimer, popTimer);

    onCopy();
  };

  return (
    <button
      type="button"
      data-testid={testId}
      data-copied={copied ? 'true' : 'false'}
      data-ripple-active={ripples.length > 0 ? 'true' : 'false'}
      data-pop-active={popPulse > 0 ? 'true' : 'false'}
      onClick={triggerMicroInteraction}
      aria-label={ariaLabel}
      className={`rr-copy-btn relative inline-flex h-10 min-w-[72px] shrink-0 items-center justify-center gap-1 overflow-hidden rounded-lg px-2.5 text-xs font-bold text-white shadow-sm ${
        copied
          ? 'bg-gradient-to-r from-emerald-600 to-teal-500 shadow-[0_0_14px_rgba(16,185,129,0.45)]'
          : 'bg-orange-600 hover:bg-orange-500'
      } ${popPulse > 0 ? 'rr-copy-btn-pop' : ''}`}
    >
      <span
        className={`relative z-[1] inline-flex items-center gap-1 whitespace-nowrap ${
          copied ? 'rr-copy-check-pop' : ''
        }`}
      >
        {copied ? (
          <>
            <Check width={14} height={14} className="h-3.5 w-3.5" />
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
