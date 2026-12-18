import React, { useEffect, useRef, useState } from 'react';
import {
  clampBikeDpr,
  computeNeonBikePoses,
  LANE_Y_FRACTIONS,
  NEON_BIKES,
  type BikeStuntPose,
  type NeonBikeSpec,
} from '../utils/neonBikeStunts';

interface NeonBikeStuntsOverlayProps {
  cardId: 'box-a-settings-hero' | 'box-b-fonts-input';
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

const REAR_AXLE_X = -15;
const FRONT_AXLE_X = 16;
const WHEEL_RADIUS = 7;

function drawWheel(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  angleRad: number,
  rimColor: string,
  accentColor: string
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer rubber tire
  ctx.beginPath();
  ctx.arc(0, 0, WHEEL_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = '#1E293B';
  ctx.stroke();

  // Glowing neon rim ring
  ctx.beginPath();
  ctx.arc(0, 0, WHEEL_RADIUS - 2.1, 0, Math.PI * 2);
  ctx.lineWidth = 1.35;
  ctx.strokeStyle = rimColor;
  ctx.stroke();

  // Spinning alloy spokes
  ctx.rotate(angleRad);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 0.9;
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * -(WHEEL_RADIUS - 2.5), Math.sin(a) * -(WHEEL_RADIUS - 2.5));
    ctx.lineTo(Math.cos(a) * (WHEEL_RADIUS - 2.5), Math.sin(a) * (WHEEL_RADIUS - 2.5));
    ctx.stroke();
  }

  // Hub center
  ctx.beginPath();
  ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
  ctx.fillStyle = '#F8FAFC';
  ctx.fill();

  ctx.restore();
}

function drawNeonSportsBike(
  ctx: CanvasRenderingContext2D,
  spec: NeonBikeSpec,
  pose: BikeStuntPose,
  scale: number
) {
  const groundY = pose.laneY + pose.yOffset;
  const wheelCenterY = -WHEEL_RADIUS;
  const pitchRad = (pose.pitchDeg * Math.PI) / 180;

  ctx.save();
  ctx.translate(pose.x, groundY);
  ctx.scale(scale, scale);

  // Soft neon exhaust streak behind muffler (especially vivid for Neon Cyan front wheelie)
  if (pose.exhaustIntensity > 0.15) {
    const streakLen = 30 + pose.exhaustIntensity * 28;
    const streakGrad = ctx.createLinearGradient(-22, -10, -22 - streakLen, -10);
    streakGrad.addColorStop(0, spec.primaryHex);
    streakGrad.addColorStop(0.45, spec.secondaryHex);
    streakGrad.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.save();
    ctx.translate(REAR_AXLE_X, wheelCenterY);
    ctx.rotate(pitchRad * 0.65);
    ctx.translate(-REAR_AXLE_X, -wheelCenterY);
    ctx.globalAlpha = 0.72 * pose.exhaustIntensity;
    ctx.fillStyle = streakGrad;
    ctx.beginPath();
    ctx.moveTo(-21, -11.5);
    ctx.lineTo(-21 - streakLen, -13.5);
    ctx.lineTo(-21 - streakLen, -7.5);
    ctx.lineTo(-21, -9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Apply stunt rotation around exact axle pivot so planted tire tracks laneY cleanly
  if (pose.pivotMode === 'rear') {
    ctx.translate(REAR_AXLE_X, wheelCenterY);
    ctx.rotate(pitchRad);
    ctx.translate(-REAR_AXLE_X, -wheelCenterY);
  } else if (pose.pivotMode === 'front') {
    ctx.translate(FRONT_AXLE_X, wheelCenterY);
    ctx.rotate(pitchRad);
    ctx.translate(-FRONT_AXLE_X, -wheelCenterY);
  } else {
    ctx.translate(0, wheelCenterY);
    ctx.rotate(pitchRad);
    ctx.translate(0, -wheelCenterY);
  }

  // Subtle underglow ellipse
  ctx.fillStyle = spec.primaryHex;
  ctx.globalAlpha = 0.18;
  ctx.beginPath();
  ctx.ellipse(0, -2.5, 22, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Rear & Front wheels
  drawWheel(ctx, REAR_AXLE_X, wheelCenterY, pose.wheelAngleRad, spec.primaryHex, spec.secondaryHex);
  drawWheel(ctx, FRONT_AXLE_X, wheelCenterY, pose.wheelAngleRad, spec.primaryHex, spec.secondaryHex);

  // Stoppie / Endo glowing amber front brake disc & caliper
  if (pose.brakeGlow > 0.05) {
    ctx.save();
    const glow = ctx.createRadialGradient(
      FRONT_AXLE_X,
      wheelCenterY,
      1,
      FRONT_AXLE_X,
      wheelCenterY,
      10
    );
    glow.addColorStop(0, `rgba(254, 240, 138, ${0.95 * pose.brakeGlow})`);
    glow.addColorStop(0.45, `rgba(245, 158, 11, ${0.72 * pose.brakeGlow})`);
    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(FRONT_AXLE_X, wheelCenterY, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Rear swingarm & under-tail exhaust pipe
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(REAR_AXLE_X, wheelCenterY);
  ctx.lineTo(-4, -10.5);
  ctx.stroke();

  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-5, -9);
  ctx.lineTo(-22, -10.5);
  ctx.stroke();

  // Inverted front suspension fork
  ctx.strokeStyle = spec.secondaryHex;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(FRONT_AXLE_X, wheelCenterY);
  ctx.lineTo(10, -19.5);
  ctx.stroke();

  // Sleek side-profile sportbike fairing, tank & sharp tail cowl
  const bodyGrad = ctx.createLinearGradient(-22, -18, 22, -8);
  bodyGrad.addColorStop(0, spec.secondaryHex);
  bodyGrad.addColorStop(0.55, spec.primaryHex);
  bodyGrad.addColorStop(1, spec.highlightHex);

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-24, -16.5); // Tail tip
  ctx.lineTo(-9, -14.5); // Seat dip
  ctx.quadraticCurveTo(-1, -19.5, 8, -18.5); // Fuel tank arch
  ctx.lineTo(20, -15.5); // Nose cowl
  ctx.quadraticCurveTo(23.5, -13, 19, -10.2); // Front fairing edge
  ctx.lineTo(9, -8); // Belly pan
  ctx.lineTo(-6, -8.8);
  ctx.lineTo(-14, -13);
  ctx.closePath();
  ctx.fill();

  // Crisp neon fairing stripe
  ctx.strokeStyle = spec.highlightHex;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-18, -14.8);
  ctx.lineTo(16.5, -13.2);
  ctx.stroke();

  // Tinted aerodynamic windscreen
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.moveTo(9, -18.5);
  ctx.lineTo(16.5, -21.2);
  ctx.lineTo(19, -15.8);
  ctx.closePath();
  ctx.fill();

  // Front LED headlight beam cone
  const beamGrad = ctx.createLinearGradient(21, -13.5, 42, -13.5);
  beamGrad.addColorStop(0, 'rgba(254, 249, 195, 0.65)');
  beamGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(21, -14.5);
  ctx.lineTo(42, -19);
  ctx.lineTo(42, -8);
  ctx.lineTo(21, -12.5);
  ctx.closePath();
  ctx.fill();

  // Rider silhouette (tucked lower for Emerald Gold high-speed sprint)
  const tuckShift = pose.tuckAmount * 2.2;
  ctx.fillStyle = '#0F172A';
  ctx.strokeStyle = spec.primaryHex;
  ctx.lineWidth = 0.9;

  // Rider torso & tucked back
  ctx.beginPath();
  ctx.moveTo(-8, -15.2);
  ctx.quadraticCurveTo(-1, -24 + tuckShift, 8, -21 + tuckShift);
  ctx.lineTo(10, -18);
  ctx.lineTo(-4, -14.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rider bent knee/boot on rearset peg
  ctx.beginPath();
  ctx.moveTo(-6, -14);
  ctx.lineTo(0, -11.5);
  ctx.lineTo(-4, -8.5);
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Rider racing helmet + glowing visor
  const helmetX = 8.5 + tuckShift * 0.5;
  const helmetY = -23 + tuckShift;
  ctx.beginPath();
  ctx.arc(helmetX, helmetY, 3.6, 0, Math.PI * 2);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = spec.primaryHex;
  ctx.stroke();

  // Visor slit
  ctx.fillStyle = spec.highlightHex;
  ctx.beginPath();
  ctx.fillRect(helmetX + 1.2, helmetY - 1.1, 2.3, 1.4);

  ctx.restore();
}

export const NeonBikeStuntsOverlay: React.FC<NeonBikeStuntsOverlayProps> = ({ cardId }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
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
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 340;
    let height = 180;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(240, Math.floor(rect.width));
      height = Math.max(120, Math.floor(rect.height));
      const dpr = clampBikeDpr(window.devicePixelRatio);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const sparks: SparkParticle[] = [];
    let rafId = 0;
    let elapsedSec = 0;
    let lastTimestamp = performance.now();
    let frameCounter = 0;

    const drawSceneFrame = (tSec: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle dashed lane guidelines at 18%, 42%, 66%, 88%
      ctx.save();
      ctx.setLineDash([8, 14]);
      ctx.lineWidth = 0.8;
      for (let i = 0; i < LANE_Y_FRACTIONS.length; i++) {
        const y = height * LANE_Y_FRACTIONS[i];
        ctx.strokeStyle = `${NEON_BIKES[i].primaryHex}33`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      const scale = Math.max(0.76, Math.min(1.0, height / 210));
      const poses = computeNeonBikePoses(width, height, tSec);

      // Emit purple tire-spin sparks behind Bike 3's rear contact patch
      const purplePose = poses[2];
      if (!reducedMotion && purplePose && purplePose.sparkIntensity > 0.5) {
        if (frameCounter % 2 === 0 && sparks.length < 36) {
          const contactX = purplePose.x + REAR_AXLE_X * scale;
          const contactY = purplePose.laneY;
          for (let s = 0; s < 2; s++) {
            sparks.push({
              x: contactX - Math.random() * 4,
              y: contactY - Math.random() * 2,
              vx: -(45 + Math.random() * 55),
              vy: -(12 + Math.random() * 26),
              life: 0,
              maxLife: 0.28 + Math.random() * 0.22,
              size: 1.3 + Math.random() * 1.4,
            });
          }
        }
      }

      // Draw purple tire-spin sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 65 * dt;
        const alpha = 1 - sp.life / sp.maxLife;
        ctx.fillStyle = `rgba(216, 180, 254, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw all 4 sleek side-profile neon sports bikes on their fixed non-overlapping lanes
      for (let i = 0; i < poses.length; i++) {
        drawNeonSportsBike(ctx, NEON_BIKES[i], poses[i], scale);
      }
    };

    if (reducedMotion) {
      drawSceneFrame(0.6, 0);
      const onResizeStatic = () => {
        resize();
        drawSceneFrame(0.6, 0);
      };
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    const tick = (now: number) => {
      rafId = 0;
      if (document.hidden) {
        lastTimestamp = now;
        return;
      }

      const dt = Math.min(0.1, Math.max(0, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      elapsedSec += dt;
      frameCounter += 1;

      drawSceneFrame(elapsedSec, dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || document.hidden) return;
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    };

    const onResize = () => {
      resize();
      drawSceneFrame(elapsedSec, 0);
    };

    drawSceneFrame(0, 0);
    startLoop();

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      data-testid={`neon-bike-canvas-${cardId}`}
      data-bike-count="4"
      data-lanes="18,42,66,88"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        borderRadius: 'inherit',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.42,
      }}
    />
  );
};
