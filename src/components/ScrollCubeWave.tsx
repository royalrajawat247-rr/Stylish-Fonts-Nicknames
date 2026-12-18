import React, { useEffect, useRef, useState } from 'react';
import {
  computeScrollCubePoses,
  computeTargetScrollProgress,
  SCROLL_CUBE_COUNT,
  SCROLL_CUBE_HALF_PX,
  SCROLL_CUBE_SIZE_PX,
  stepDampedScrollProgress,
  type CubeIconKind,
} from '../utils/scrollCubeWave';

const CubeFaceIcon: React.FC<{ kind: CubeIconKind; strokeColor: string }> = ({
  kind,
  strokeColor,
}) => {
  switch (kind) {
    case 'alpha':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 18L9.5 6L15 18M6 14.5h7M17.5 18a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5Zm2.5-5v5" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2Z" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4Z" />
        </svg>
      );
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13 2L4 14h7l-1 8 10-12h-7Z" />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 4h12l4 5-10 11L2 9Z" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z" />
        </svg>
      );
    case 'flame':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c3 4 6 6.5 6 10.5a6 6 0 1 1-12 0c0-2.4 1.2-4.4 3-6 .3 1.7 1.4 2.7 2.5 3.1C11.2 8 11.4 5.5 12 3Z" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3L3 19h18L12 3Zm0 0v16" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6Z" />
        </svg>
      );
    case 'nib':
    default:
      return (
        <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke={strokeColor} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l6 10-6 8-6-8Z M12 3v9" />
        </svg>
      );
  }
};

const FACE_TRANSFORMS: ReadonlyArray<string> = [
  `rotateY(0deg) translateZ(${SCROLL_CUBE_HALF_PX}px)`,
  `rotateY(180deg) translateZ(${SCROLL_CUBE_HALF_PX}px)`,
  `rotateY(90deg) translateZ(${SCROLL_CUBE_HALF_PX}px)`,
  `rotateY(-90deg) translateZ(${SCROLL_CUBE_HALF_PX}px)`,
  `rotateX(90deg) translateZ(${SCROLL_CUBE_HALF_PX}px)`,
  `rotateX(-90deg) translateZ(${SCROLL_CUBE_HALF_PX}px)`,
];

const EDGE_VAR_BY_SLOT: Record<0 | 1 | 2, string> = {
  0: 'var(--rr-grad-from)',
  1: 'var(--rr-grad-via)',
  2: 'var(--rr-grad-to)',
};

const CUBE_STATIC_SPECS = computeScrollCubePoses(0, 1440, 900);

export const ScrollCubeWave: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const posRefs = useRef<Array<HTMLDivElement | null>>(Array(SCROLL_CUBE_COUNT).fill(null));
  const cubeRefs = useRef<Array<HTMLDivElement | null>>(Array(SCROLL_CUBE_COUNT).fill(null));
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    let targetProgress = computeTargetScrollProgress(
      window.scrollY,
      document.documentElement.scrollHeight,
      window.innerHeight
    );
    let smoothedProgress = reducedMotion ? targetProgress : Math.max(0, targetProgress - 0.08);
    let rafId = 0;
    let lastTime = performance.now();

    const applyPoses = (progress: number) => {
      const poses = computeScrollCubePoses(
        progress,
        window.innerWidth,
        window.innerHeight
      );
      if (containerRef.current) {
        containerRef.current.dataset.scrollProgress = progress.toFixed(3);
      }
      for (let i = 0; i < poses.length; i++) {
        const pose = poses[i];
        const posEl = posRefs.current[i];
        const cubeEl = cubeRefs.current[i];
        if (posEl) {
          posEl.style.transform = `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px, 0)`;
        }
        if (cubeEl) {
          cubeEl.style.transform = `rotateX(${pose.rotateX.toFixed(2)}deg) rotateY(${pose.rotateY.toFixed(2)}deg) rotateZ(${pose.rotateZ.toFixed(2)}deg)`;
        }
      }
    };

    // Initial paint immediately places all 10 cubes cleanly
    applyPoses(smoothedProgress);

    if (reducedMotion) {
      const onResizeStatic = () => applyPoses(targetProgress);
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    const tick = (now: number) => {
      rafId = 0;
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = (now - lastTime) / 1000;
      lastTime = now;

      smoothedProgress = stepDampedScrollProgress(smoothedProgress, targetProgress, dt);
      applyPoses(smoothedProgress);

      if (Math.abs(targetProgress - smoothedProgress) > 0.0004) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (rafId || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const onScrollOrResize = () => {
      targetProgress = computeTargetScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      scheduleTick();
    };

    const onVisibilityChange = () => {
      if (!document.hidden && Math.abs(targetProgress - smoothedProgress) > 0.0004) {
        scheduleTick();
      }
    };

    // Kick off gentle initial settle
    scheduleTick();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      data-testid="scroll-cube-wave"
      data-scroll-progress="0.000"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden',
        perspective: '900px',
      }}
    >
      {CUBE_STATIC_SPECS.map((spec, idx) => {
        const edgeColor = EDGE_VAR_BY_SLOT[spec.edgeSlot];
        return (
          <div
            key={spec.index}
            ref={(el) => {
              posRefs.current[idx] = el;
            }}
            data-testid={`scroll-cube-${spec.index}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${SCROLL_CUBE_SIZE_PX}px`,
              height: `${SCROLL_CUBE_SIZE_PX}px`,
              marginLeft: `-${SCROLL_CUBE_HALF_PX}px`,
              marginTop: `-${SCROLL_CUBE_HALF_PX}px`,
              willChange: 'transform',
            }}
          >
            <div
              ref={(el) => {
                cubeRefs.current[idx] = el;
              }}
              style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
            >
              {FACE_TRANSFORMS.map((faceTransform, faceIdx) => (
                <div
                  key={faceIdx}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(10, 10, 15, 0.78)',
                    border: `1px solid ${edgeColor}`,
                    boxShadow: `0 0 8px rgba(0, 0, 0, 0.65), inset 0 0 6px rgba(255, 255, 255, 0.08)`,
                    borderRadius: '4px',
                    transform: faceTransform,
                    backfaceVisibility: 'visible',
                  }}
                >
                  <CubeFaceIcon kind={spec.icon} strokeColor={edgeColor} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
