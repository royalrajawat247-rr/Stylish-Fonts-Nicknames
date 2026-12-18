import React, { useEffect, useRef } from 'react';
import type { ThemeSceneId } from '../types';

export const THEME_SCENE_META: Record<
  ThemeSceneId,
  {
    label: { en: string; hi: string };
    isLight: false;
    orbGradient: string;
    gradientColors: [string, string, string];
  }
> = {
  'amoled-orbs-brahmand': {
    label: {
      en: 'AMOLED Dark • Rotating Brahmand Galaxy',
      hi: 'AMOLED डार्क • घूमता ब्रह्मांड गैलेक्सी',
    },
    isLight: false,
    orbGradient: 'conic-gradient(from 35deg, #f97316, #9d4edd, #22d3ee, #fbbf24, #f97316)',
    gradientColors: ['#fb923c', '#c084fc', '#22d3ee'],
  },
  'amoled-emerald-leaves': {
    label: {
      en: 'AMOLED Dark • 3D Falling Leaves',
      hi: 'AMOLED डार्क • 3D गिरती पत्तियां',
    },
    isLight: false,
    orbGradient: 'conic-gradient(from 60deg, #10b981, #fbbf24, #059669, #f59e0b, #10b981)',
    gradientColors: ['#34d399', '#fbbf24', '#2dd4bf'],
  },
  'amoled-galaxy-prism': {
    label: {
      en: 'AMOLED Dark • Cyber 3D Typography Cube',
      hi: 'AMOLED डार्क • साइबर 3D टाइपोग्राफी क्यूब',
    },
    isLight: false,
    orbGradient: 'conic-gradient(from 90deg, #22d3ee, #9d4edd, #38bdf8, #f472b6, #22d3ee)',
    gradientColors: ['#22d3ee', '#c084fc', '#f472b6'],
  },
  'amoled-crystal-aurora': {
    label: {
      en: 'AMOLED Dark • 3D Aurora & Ice Orbs',
      hi: 'AMOLED डार्क • 3D ऑरोरा और आइस ऑर्ब्स',
    },
    isLight: false,
    orbGradient: 'conic-gradient(from 120deg, #38bdf8, #10b981, #f59e0b, #9d4edd, #38bdf8)',
    gradientColors: ['#38bdf8', '#a78bfa', '#34d399'],
  },
};

interface Star {
  arm: number;
  angle: number;
  radius: number;
  zBias: number;
  size: number;
  hue: string;
  speed: number;
}

interface BouncingOrb {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  c1: string;
  c2: string;
  orbitAngle: number;
  orbitSpeed: number;
}

interface Leaf3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  rx: number;
  ry: number;
  rz: number;
  drx: number;
  dry: number;
  drz: number;
  size: number;
  isGold: boolean;
}

interface OrbitingPlanet {
  orbitRadiusFactor: number;
  tiltY: number;
  speed: number;
  phase: number;
  radius: number;
  c1: string;
  c2: string;
  hasRing?: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const CUBE_VERTICES: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_FACES: Array<{
  indices: [number, number, number, number];
  glyph: string;
  fill: string;
  stroke: string;
  glyphColor: string;
}> = [
  {
    indices: [4, 5, 6, 7],
    glyph: 'A',
    fill: 'rgba(157, 78, 221, 0.28)',
    stroke: 'rgba(199, 125, 255, 0.88)',
    glyphColor: '#f5d0fe',
  },
  {
    indices: [1, 0, 3, 2],
    glyph: 'Ω',
    fill: 'rgba(34, 211, 238, 0.24)',
    stroke: 'rgba(103, 232, 249, 0.88)',
    glyphColor: '#cffafe',
  },
  {
    indices: [5, 1, 2, 6],
    glyph: '★',
    fill: 'rgba(249, 115, 22, 0.24)',
    stroke: 'rgba(251, 146, 60, 0.88)',
    glyphColor: '#ffedd5',
  },
  {
    indices: [0, 4, 7, 3],
    glyph: '♛',
    fill: 'rgba(234, 179, 8, 0.24)',
    stroke: 'rgba(250, 204, 21, 0.88)',
    glyphColor: '#fef9c3',
  },
  {
    indices: [3, 2, 6, 7],
    glyph: '✦',
    fill: 'rgba(56, 189, 248, 0.22)',
    stroke: 'rgba(125, 211, 252, 0.85)',
    glyphColor: '#e0f2fe',
  },
  {
    indices: [0, 1, 5, 4],
    glyph: '⚡',
    fill: 'rgba(168, 85, 247, 0.24)',
    stroke: 'rgba(216, 180, 254, 0.85)',
    glyphColor: '#f3e8ff',
  },
];

function rotatePoint3D(v: Vec3, ax: number, ay: number, az: number): Vec3 {
  // Rotate X
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y1 = v.y * cosX - v.z * sinX;
  const z1 = v.y * sinX + v.z * cosX;

  // Rotate Y
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x2 = v.x * cosY + z1 * sinY;
  const z2 = -v.x * sinY + z1 * cosY;

  // Rotate Z
  const cosZ = Math.cos(az);
  const sinZ = Math.sin(az);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  return { x: x3, y: y3, z: z2 };
}

interface Font3DCanvasProps {
  scene: ThemeSceneId;
}

export const Font3DCanvas: React.FC<Font3DCanvasProps> = ({ scene }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<ThemeSceneId>(scene);

  useEffect(() => {
    sceneRef.current = scene;
  }, [scene]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const stars: Star[] = Array.from({ length: 110 }, (_, i) => {
      const arm = i % 3;
      const frac = i / 110;
      return {
        arm,
        angle: arm * ((Math.PI * 2) / 3) + frac * 5.8,
        radius: 0.1 + frac * 0.78,
        zBias: ((i * 19) % 100) / 100 - 0.5,
        size: 1.15 + (i % 3) * 0.85,
        hue:
          i % 5 === 0
            ? '#fbbf24'
            : i % 4 === 0
            ? '#c084fc'
            : i % 3 === 0
            ? '#22d3ee'
            : '#f1f5f9',
        speed: 0.12 + (i % 5) * 0.03,
      };
    });

    const planets: OrbitingPlanet[] = [
      {
        orbitRadiusFactor: 0.25,
        tiltY: 0.44,
        speed: 0.48,
        phase: 0.4,
        radius: 17,
        c1: '#fb923c',
        c2: '#7c2d12',
        hasRing: true,
      },
      {
        orbitRadiusFactor: 0.39,
        tiltY: 0.42,
        speed: -0.32,
        phase: 2.3,
        radius: 13,
        c1: '#38bdf8',
        c2: '#1e3a8a',
      },
      {
        orbitRadiusFactor: 0.51,
        tiltY: 0.4,
        speed: 0.22,
        phase: 4.5,
        radius: 21,
        c1: '#c084fc',
        c2: '#4c1d95',
        hasRing: true,
      },
    ];

    const orbs: BouncingOrb[] = [
      {
        x: width * 0.2,
        y: height * 0.28,
        z: 0.22,
        vx: 0.56,
        vy: 0.42,
        vz: 0.004,
        r: 44,
        c1: '#fb923c',
        c2: '#7c2d12',
        orbitAngle: 0,
        orbitSpeed: 0.014,
      },
      {
        x: width * 0.78,
        y: height * 0.34,
        z: -0.2,
        vx: -0.48,
        vy: 0.46,
        vz: -0.003,
        r: 36,
        c1: '#22d3ee',
        c2: '#164e63',
        orbitAngle: 2.1,
        orbitSpeed: -0.015,
      },
      {
        x: width * 0.52,
        y: height * 0.72,
        z: 0.32,
        vx: 0.44,
        vy: -0.44,
        vz: 0.0035,
        r: 40,
        c1: '#c084fc',
        c2: '#4c1d95',
        orbitAngle: 4.2,
        orbitSpeed: 0.012,
      },
      {
        x: width * 0.22,
        y: height * 0.76,
        z: -0.1,
        vx: 0.36,
        vy: -0.36,
        vz: 0.0025,
        r: 28,
        c1: '#10b981',
        c2: '#064e3b',
        orbitAngle: 1.2,
        orbitSpeed: 0.016,
      },
    ];

    const leaves: Leaf3D[] = Array.from({ length: 26 }, (_, i) => ({
      x: (i * 137) % Math.max(320, width),
      y: (i * 89) % Math.max(480, height),
      z: ((i % 7) - 3) * 0.14,
      vx: 0.44 + (i % 4) * 0.16,
      vy: 0.78 + (i % 5) * 0.2,
      rx: i * 0.6,
      ry: i * 0.9,
      rz: i * 0.4,
      drx: 0.022 + (i % 3) * 0.009,
      dry: 0.026 + (i % 4) * 0.008,
      drz: 0.016 + (i % 2) * 0.008,
      size: 13 + (i % 4) * 4,
      isGold: i % 3 === 0,
    }));

    const drawOrb = (o: BouncingOrb, stepMotion: boolean, isLight: boolean, alpha: number) => {
      if (stepMotion) {
        o.x += o.vx;
        o.y += o.vy;
        o.z += o.vz;
        o.orbitAngle += o.orbitSpeed;

        if (o.x < o.r || o.x > width - o.r) o.vx *= -1;
        if (o.y < o.r + 56 || o.y > height - o.r - 64) o.vy *= -1;
        if (o.z > 0.6 || o.z < -0.5) o.vz *= -1;

        o.x = Math.max(o.r, Math.min(width - o.r, o.x));
        o.y = Math.max(o.r + 56, Math.min(height - o.r - 64, o.y));
      }

      const scale = 1 + o.z * 0.35;
      const radius = o.r * scale;
      const drawX = o.x + Math.cos(o.orbitAngle) * 16;
      const drawY = o.y + Math.sin(o.orbitAngle) * 12;

      const grad = ctx.createRadialGradient(
        drawX - radius * 0.34,
        drawY - radius * 0.34,
        radius * 0.08,
        drawX,
        drawY,
        radius
      );
      if (isLight) {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.5, o.c1);
        grad.addColorStop(1, 'rgba(148, 163, 184, 0.38)');
      } else {
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.28, o.c1);
        grad.addColorStop(0.86, o.c2);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0.12)');
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = isLight ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.38)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    };

    const drawLeaves = (count: number, stepMotion: boolean, isLight: boolean, time: number) => {
      for (let i = 0; i < count; i++) {
        const lf = leaves[i];
        if (stepMotion) {
          lf.x += lf.vx + Math.sin(time + i) * 0.32;
          lf.y += lf.vy;
          lf.rx += lf.drx;
          lf.ry += lf.dry;
          lf.rz += lf.drz;

          if (lf.y > height + 34) {
            lf.y = -28;
            lf.x = (lf.x + width * 0.31) % width;
          }
          if (lf.x > width + 34) {
            lf.x = -28;
          }
        }

        const scaleX = Math.max(0.24, Math.abs(Math.cos(lf.ry)));
        const scaleY = Math.max(0.32, Math.abs(Math.cos(lf.rx)));
        const depth = 0.85 + (lf.z + 0.5) * 0.45;

        ctx.save();
        ctx.translate(lf.x, lf.y);
        ctx.rotate(lf.rz);
        ctx.scale(scaleX * depth, scaleY * depth);
        ctx.globalAlpha = isLight ? 0.72 : 0.88;

        ctx.beginPath();
        ctx.moveTo(0, -lf.size);
        ctx.quadraticCurveTo(lf.size * 0.92, 0, 0, lf.size);
        ctx.quadraticCurveTo(-lf.size * 0.92, 0, 0, -lf.size);
        ctx.closePath();

        ctx.fillStyle = lf.isGold
          ? isLight
            ? '#d97706'
            : '#fbbf24'
          : isLight
          ? '#059669'
          : '#10b981';
        ctx.fill();

        ctx.strokeStyle = lf.isGold ? '#fef3c7' : '#a7f3d0';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, -lf.size * 0.8);
        ctx.lineTo(0, lf.size * 0.8);
        ctx.stroke();

        ctx.restore();
      }
    };

    const drawCyberCube = (cx: number, cy: number, cubeScale: number, time: number) => {
      const ax = time * 0.55;
      const ay = time * 0.78;
      const az = time * 0.32;
      const focal = 4.2;

      const transformed = CUBE_VERTICES.map((v) => rotatePoint3D(v, ax, ay, az));
      const projected = transformed.map((v) => {
        const depth = focal + v.z;
        const factor = focal / Math.max(1.2, depth);
        return {
          x: cx + v.x * cubeScale * factor,
          y: cy + v.y * cubeScale * factor,
          z: v.z,
          scale: factor,
        };
      });

      const sortedFaces = CUBE_FACES.map((face) => {
        const avgZ =
          face.indices.reduce((sum, idx) => sum + transformed[idx].z, 0) /
          face.indices.length;
        return { face, avgZ };
      }).sort((a, b) => b.avgZ - a.avgZ);

      for (const { face, avgZ } of sortedFaces) {
        const pts = face.indices.map((idx) => projected[idx]);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        ctx.lineTo(pts[1].x, pts[1].y);
        ctx.lineTo(pts[2].x, pts[2].y);
        ctx.lineTo(pts[3].x, pts[3].y);
        ctx.closePath();

        ctx.fillStyle = face.fill;
        ctx.fill();
        ctx.strokeStyle = face.stroke;
        ctx.lineWidth = avgZ < 0 ? 2 : 1.2;
        ctx.stroke();

        // Center glyph on cube face
        const gx = pts.reduce((s, p) => s + p.x, 0) / 4;
        const gy = pts.reduce((s, p) => s + p.y, 0) / 4;
        const faceAlpha = avgZ < 0.25 ? 0.96 : 0.38;
        const fontPx = Math.round(cubeScale * 0.44 * (avgZ < 0 ? 1.05 : 0.85));

        ctx.globalAlpha = faceAlpha;
        ctx.fillStyle = face.glyphColor;
        ctx.font = `700 ${fontPx}px "Plus Jakarta Sans", system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(face.glyph, gx, gy);
        ctx.restore();
      }
    };

    let rafId = 0;
    let time = 0;
    let lastDraw = 0;

    const drawFrame = (now: number, stepMotion: boolean) => {
      const currentScene = sceneRef.current;

      if (stepMotion) {
        time += 0.016;
      }

      const cx = width * 0.5;
      const cy = height * 0.46;
      const minDim = Math.min(width, height);

      // Strict Pure AMOLED Black (#000000) base with glowing 3D accents behind smoked glass
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const nebula = ctx.createRadialGradient(cx, cy, minDim * 0.04, cx, cy, minDim * 0.78);
      if (currentScene === 'amoled-orbs-brahmand') {
        nebula.addColorStop(0, 'rgba(157, 78, 221, 0.34)');
        nebula.addColorStop(0.45, 'rgba(249, 115, 22, 0.16)');
        nebula.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (currentScene === 'amoled-emerald-leaves') {
        nebula.addColorStop(0, 'rgba(16, 185, 129, 0.24)');
        nebula.addColorStop(0.55, 'rgba(245, 158, 11, 0.10)');
        nebula.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (currentScene === 'amoled-crystal-aurora') {
        nebula.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
        nebula.addColorStop(0.5, 'rgba(16, 185, 129, 0.16)');
        nebula.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        nebula.addColorStop(0, 'rgba(34, 211, 238, 0.28)');
        nebula.addColorStop(0.5, 'rgba(157, 78, 221, 0.24)');
        nebula.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, width, height);

      if (currentScene === 'amoled-orbs-brahmand') {
        // Scene 1: Bright Tilted Spiral Galaxy Rings + Orbiting Planets + Depth-Sorted Stars
        ctx.save();
        ctx.translate(cx, cy);
        const ringTilt = 0.42;
        const ringColors = [
          'rgba(192, 132, 252, 0.72)',
          'rgba(251, 146, 60, 0.62)',
          'rgba(34, 211, 238, 0.56)',
          'rgba(157, 78, 221, 0.48)',
        ];
        for (let rIdx = 0; rIdx < 4; rIdx++) {
          const radiusX = minDim * (0.2 + rIdx * 0.11);
          const radiusY = radiusX * ringTilt;
          ctx.save();
          ctx.rotate(-0.26 + rIdx * 0.08 + Math.sin(time * 0.28 + rIdx) * 0.05);
          ctx.beginPath();
          ctx.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
          ctx.strokeStyle = ringColors[rIdx];
          ctx.lineWidth = rIdx === 0 ? 2 : 1.5;
          ctx.stroke();
          ctx.restore();
        }

        // Depth-sorted twinkling stars
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const a = s.angle + time * s.speed;
          const rad = minDim * s.radius;
          const px = Math.cos(a) * rad;
          const py = Math.sin(a) * rad * 0.44 + s.zBias * 120;
          const depthScale = 0.75 + (Math.sin(a) + 1) * 0.4;
          ctx.globalAlpha = 0.55 + 0.45 * Math.sin(time * 2.2 + i);
          ctx.fillStyle = s.hue;
          ctx.beginPath();
          ctx.arc(px, py, s.size * depthScale, 0, Math.PI * 2);
          ctx.fill();
        }

        // Glowing orbiting planets
        ctx.globalAlpha = 1;
        for (const p of planets) {
          const angle = p.phase + time * p.speed;
          const orbitRx = minDim * p.orbitRadiusFactor;
          const orbitRy = orbitRx * p.tiltY;
          const px = Math.cos(angle) * orbitRx;
          const py = Math.sin(angle) * orbitRy;
          const depthScale = 0.8 + (Math.sin(angle) + 1) * 0.25;
          const pr = p.radius * depthScale;

          const pGrad = ctx.createRadialGradient(
            px - pr * 0.35,
            py - pr * 0.35,
            pr * 0.1,
            px,
            py,
            pr
          );
          pGrad.addColorStop(0, '#ffffff');
          pGrad.addColorStop(0.32, p.c1);
          pGrad.addColorStop(1, p.c2);

          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, Math.PI * 2);
          ctx.fillStyle = pGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 1;
          ctx.stroke();

          if (p.hasRing) {
            ctx.beginPath();
            ctx.ellipse(px, py, pr * 1.9, pr * 0.52, -0.3, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(254, 240, 138, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
          ctx.restore();
        }
        ctx.restore();

        for (let i = 0; i < 2; i++) {
          drawOrb(orbs[i], stepMotion, false, 0.65);
        }
      } else if (currentScene === 'amoled-emerald-leaves') {
        // Scene 2: 3D Falling Leaves drifting diagonally + soft emerald/gold orbs
        drawOrb(orbs[2], stepMotion, false, 0.45);
        drawOrb(orbs[3], stepMotion, false, 0.45);
        drawLeaves(leaves.length, stepMotion, false, time);
      } else if (currentScene === 'amoled-galaxy-prism') {
        // Scene 3: Cyber 3D Typography Cube ("A", "Ω", "★", "♛") + Bouncing Glossy 3D Orbs
        ctx.save();
        ctx.translate(cx, cy);
        for (let i = 0; i < 55; i++) {
          const s = stars[i];
          const a = s.angle + time * (s.speed * 0.7);
          const rad = minDim * s.radius;
          const px = Math.cos(a) * rad;
          const py = Math.sin(a) * rad * 0.5 + s.zBias * 110;
          ctx.globalAlpha = 0.45 + 0.4 * Math.sin(time * 2 + i);
          ctx.fillStyle = i % 2 === 0 ? '#22d3ee' : '#c084fc';
          ctx.beginPath();
          ctx.arc(px, py, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        ctx.globalAlpha = 1;

        for (const o of orbs) {
          drawOrb(o, stepMotion, false, 0.78);
        }
        drawCyberCube(cx, cy, Math.min(138, minDim * 0.25), time);
      } else {
        // Scene 4: AMOLED Crystal Aurora • Floating Glass Orbs & 3D Falling Leaves
        for (const o of orbs) {
          drawOrb(o, stepMotion, false, 0.62);
        }
        drawLeaves(leaves.length, stepMotion, false, time);
      }

      lastDraw = now;
    };

    const loop = (now: number) => {
      if (!document.hidden) {
        if (now - lastDraw >= 32) {
          drawFrame(now, true);
        }
      }
      rafId = window.requestAnimationFrame(loop);
    };

    drawFrame(performance.now(), false);

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      if (!document.hidden) {
        lastDraw = 0;
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="font-3d-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
};
