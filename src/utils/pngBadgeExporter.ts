import type { BadgeAspectRatio, BadgeExportItem, BadgeThemeId } from '../types';

export interface BadgeThemeSpec {
  id: BadgeThemeId;
  name: { en: string; hi: string };
  bgTop: string;
  bgBottom: string;
  glowPrimary: string;
  glowSecondary: string;
  borderOuter: string;
  borderInner: string;
  accent: string;
  labelColor: string;
  textColor: string;
  footerColor: string;
  swatchGradient: string;
}

export const BADGE_THEMES: Record<BadgeThemeId, BadgeThemeSpec> = {
  'amoled-neon': {
    id: 'amoled-neon',
    name: { en: 'AMOLED Neon', hi: 'AMOLED निऑन' },
    bgTop: '#07070c',
    bgBottom: '#120a1f',
    glowPrimary: 'rgba(249, 115, 22, 0.34)',
    glowSecondary: 'rgba(168, 85, 247, 0.32)',
    borderOuter: '#f97316',
    borderInner: 'rgba(168, 85, 247, 0.45)',
    accent: '#fb923c',
    labelColor: '#c4b5fd',
    textColor: '#ffffff',
    footerColor: '#94a3b8',
    swatchGradient: 'linear-gradient(135deg, #f97316, #9333ea)',
  },
  'royal-gold': {
    id: 'royal-gold',
    name: { en: 'Royal Gold', hi: 'रॉयल गोल्ड' },
    bgTop: '#0b0907',
    bgBottom: '#1b1409',
    glowPrimary: 'rgba(245, 158, 11, 0.32)',
    glowSecondary: 'rgba(234, 179, 8, 0.22)',
    borderOuter: '#f59e0b',
    borderInner: 'rgba(251, 191, 36, 0.4)',
    accent: '#fbbf24',
    labelColor: '#fcd34d',
    textColor: '#fffbeb',
    footerColor: '#a8a29e',
    swatchGradient: 'linear-gradient(135deg, #f59e0b, #78350f)',
  },
  'cyber-cyan': {
    id: 'cyber-cyan',
    name: { en: 'Cyber Cyan', hi: 'साइबर सियान' },
    bgTop: '#040b14',
    bgBottom: '#0a1628',
    glowPrimary: 'rgba(6, 182, 212, 0.32)',
    glowSecondary: 'rgba(99, 102, 241, 0.28)',
    borderOuter: '#22d3ee',
    borderInner: 'rgba(99, 102, 241, 0.45)',
    accent: '#38bdf8',
    labelColor: '#7dd3fc',
    textColor: '#f0f9ff',
    footerColor: '#94a3b8',
    swatchGradient: 'linear-gradient(135deg, #06b6d4, #4f46e5)',
  },
  'clean-light': {
    id: 'clean-light',
    name: { en: 'Clean Ivory', hi: 'क्लीन लाइट' },
    bgTop: '#ffffff',
    bgBottom: '#f4f1ea',
    glowPrimary: 'rgba(249, 115, 22, 0.14)',
    glowSecondary: 'rgba(139, 92, 246, 0.12)',
    borderOuter: '#ea580c',
    borderInner: 'rgba(15, 23, 42, 0.14)',
    accent: '#ea580c',
    labelColor: '#64748b',
    textColor: '#0f172a',
    footerColor: '#475569',
    swatchGradient: 'linear-gradient(135deg, #ffffff, #fed7aa)',
  },
};

export interface BadgeDimensions {
  width: number;
  height: number;
  padding: number;
}

export function getBadgeDimensions(aspect: BadgeAspectRatio): BadgeDimensions {
  if (aspect === 'square') {
    return { width: 1080, height: 1080, padding: 72 };
  }
  return { width: 1200, height: 630, padding: 64 };
}

export function segmentGraphemes(input: string): string[] {
  if (!input) return [];
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(input), (seg) => seg.segment);
  }
  return Array.from(input);
}

export function sanitizeBadgeFilename(items: BadgeExportItem[]): string {
  const firstLabel = items[0]?.label || 'stylish-font';
  const slug = firstLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  const suffix = items.length > 1 ? `-${items.length}-styles` : '';
  return `${slug || 'font'}${suffix}-badge.png`;
}

export function computeBadgeFontSize(
  itemCount: number,
  maxCharLength: number,
  aspect: BadgeAspectRatio
): number {
  const isSquare = aspect === 'square';
  if (itemCount <= 1) {
    if (maxCharLength <= 10) return isSquare ? 104 : 88;
    if (maxCharLength <= 18) return isSquare ? 82 : 72;
    if (maxCharLength <= 30) return isSquare ? 62 : 54;
    return isSquare ? 46 : 40;
  }
  if (itemCount === 2) {
    if (isSquare) return maxCharLength > 24 ? 54 : 70;
    return maxCharLength > 24 ? 42 : 54;
  }
  if (itemCount === 3) {
    if (isSquare) return maxCharLength > 24 ? 44 : 58;
    return maxCharLength > 24 ? 34 : 44;
  }
  if (isSquare) return maxCharLength > 24 ? 36 : 46;
  return maxCharLength > 24 ? 28 : 36;
}

export function wrapTextForWidth(
  text: string,
  maxWidth: number,
  measureWidth: (candidate: string) => number
): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [''];
  if (measureWidth(trimmed) <= maxWidth) return [trimmed];

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  const pushGraphemeWrapped = (word: string) => {
    const graphemes = segmentGraphemes(word);
    let chunk = '';
    for (const g of graphemes) {
      const next = chunk + g;
      if (chunk && measureWidth(next) > maxWidth) {
        lines.push(chunk);
        chunk = g;
      } else {
        chunk = next;
      }
    }
    if (chunk) {
      current = chunk;
    }
  };

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measureWidth(candidate) <= maxWidth) {
      current = candidate;
    } else if (!current) {
      pushGraphemeWrapped(word);
    } else {
      lines.push(current);
      if (measureWidth(word) <= maxWidth) {
        current = word;
      } else {
        current = '';
        pushGraphemeWrapped(word);
      }
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines.length > 0 ? lines : [trimmed];
}

export interface RenderBadgeOptions {
  items: BadgeExportItem[];
  themeId: BadgeThemeId;
  aspect: BadgeAspectRatio;
  showLabels: boolean;
  subtitle?: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function renderFontBadgeToCanvas(
  canvas: HTMLCanvasElement,
  options: RenderBadgeOptions
): void {
  const { items, themeId, aspect, showLabels, subtitle = 'Stylish Fonts & Nicknames · RR Tech Labs' } =
    options;
  const theme = BADGE_THEMES[themeId] ?? BADGE_THEMES['amoled-neon'];
  const { width, height, padding } = getBadgeDimensions(aspect);

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, theme.bgTop);
  bgGrad.addColorStop(1, theme.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Ambient radial glow orbs
  const orb1 = ctx.createRadialGradient(
    width * 0.22,
    height * 0.2,
    20,
    width * 0.22,
    height * 0.2,
    width * 0.52
  );
  orb1.addColorStop(0, theme.glowPrimary);
  orb1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, width, height);

  const orb2 = ctx.createRadialGradient(
    width * 0.82,
    height * 0.82,
    20,
    width * 0.82,
    height * 0.82,
    width * 0.48
  );
  orb2.addColorStop(0, theme.glowSecondary);
  orb2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, width, height);

  // 3. Outer & Inner Frame
  const frameX = padding * 0.5;
  const frameY = padding * 0.5;
  const frameW = width - padding;
  const frameH = height - padding;

  ctx.save();
  ctx.strokeStyle = theme.borderOuter;
  ctx.lineWidth = 3;
  ctx.shadowColor = theme.borderOuter;
  ctx.shadowBlur = themeId === 'clean-light' ? 0 : 22;
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 32);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = theme.borderInner;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, frameX + 12, frameY + 12, frameW - 24, frameH - 24, 24);
  ctx.stroke();
  ctx.restore();

  // 4. Corner decorative tech ticks
  const tickLen = 22;
  const inset = frameX + 26;
  const rightEdge = frameX + frameW - 26;
  const bottomEdge = frameY + frameH - 26;
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const corners: Array<[number, number, number, number]> = [
    [inset, inset, 1, 1],
    [rightEdge, inset, -1, 1],
    [inset, bottomEdge, 1, -1],
    [rightEdge, bottomEdge, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * tickLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * tickLen, cy);
    ctx.stroke();
  }

  // 5. Render selected font outputs
  const activeItems = items.slice(0, 5);
  const contentMaxWidth = frameW - 120;
  const headerReserve = 66;
  const footerReserve = 76;
  const availableHeight = frameH - headerReserve - footerReserve;

  const maxGraphemeLen = activeItems.reduce(
    (max, item) => Math.max(max, segmentGraphemes(item.output).length),
    0
  );
  let fontSize = computeBadgeFontSize(activeItems.length, maxGraphemeLen, aspect);

  const fontFamily =
    '"Plus Jakarta Sans", "DM Sans", "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", "Noto Sans Devanagari", system-ui, sans-serif';

  interface PreparedBlock {
    label: string;
    lines: string[];
    fontSize: number;
    lineHeight: number;
  }

  const measureAndLayout = (candidateSize: number): { blocks: PreparedBlock[]; totalHeight: number } => {
    const blocks: PreparedBlock[] = [];
    let total = 0;
    const gap = activeItems.length > 1 ? (activeItems.length >= 4 ? 22 : 30) : 0;

    for (let i = 0; i < activeItems.length; i++) {
      const item = activeItems[i];
      ctx.font = `700 ${candidateSize}px ${fontFamily}`;
      const lines = wrapTextForWidth(item.output, contentMaxWidth, (s) => ctx.measureText(s).width);
      const lineHeight = Math.round(candidateSize * 1.24);
      const labelHeight = showLabels ? 28 : 0;
      total += labelHeight + lines.length * lineHeight;
      if (i < activeItems.length - 1) total += gap;
      blocks.push({ label: item.label, lines, fontSize: candidateSize, lineHeight });
    }
    return { blocks, totalHeight: total };
  };

  let layout = measureAndLayout(fontSize);
  while (layout.totalHeight > availableHeight && fontSize > 22) {
    fontSize -= 4;
    layout = measureAndLayout(fontSize);
  }

  let cursorY = frameY + headerReserve + Math.max(0, (availableHeight - layout.totalHeight) / 2);
  const centerX = width / 2;
  const blockGap = activeItems.length > 1 ? (activeItems.length >= 4 ? 22 : 30) : 0;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  layout.blocks.forEach((block, idx) => {
    if (showLabels && block.label) {
      ctx.save();
      ctx.font = `600 18px ${fontFamily}`;
      ctx.fillStyle = theme.labelColor;
      ctx.fillText(block.label, centerX, cursorY);
      ctx.restore();
      cursorY += 28;
    }

    ctx.save();
    ctx.font = `700 ${block.fontSize}px ${fontFamily}`;
    ctx.fillStyle = theme.textColor;
    if (themeId !== 'clean-light') {
      ctx.shadowColor = theme.glowPrimary;
      ctx.shadowBlur = 16;
    }
    for (const line of block.lines) {
      ctx.fillText(line, centerX, cursorY);
      cursorY += block.lineHeight;
    }
    ctx.restore();

    if (idx < layout.blocks.length - 1) {
      // Subtle separator line between multi-selected outputs
      const sepY = cursorY + blockGap * 0.45;
      ctx.save();
      ctx.strokeStyle = theme.borderInner;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX - 140, sepY);
      ctx.lineTo(centerX + 140, sepY);
      ctx.stroke();
      ctx.restore();
      cursorY += blockGap;
    }
  });

  // 6. Subtle signature footer
  ctx.save();
  ctx.font = `600 17px ${fontFamily}`;
  ctx.fillStyle = theme.footerColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText(subtitle, centerX, frameY + frameH - 28);
  ctx.restore();
}

export async function downloadFontBadgePng(options: RenderBadgeOptions): Promise<string> {
  const canvas = document.createElement('canvas');
  renderFontBadgeToCanvas(canvas, options);

  const filename = sanitizeBadgeFilename(options.items);
  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((result) => resolve(result), 'image/png');
  });

  const link = document.createElement('a');
  let objectUrl: string | null = null;
  if (blob) {
    objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
  } else {
    link.href = canvas.toDataURL('image/png');
  }

  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();

  setTimeout(() => {
    link.remove();
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
    }
  }, 1000);

  return filename;
}
