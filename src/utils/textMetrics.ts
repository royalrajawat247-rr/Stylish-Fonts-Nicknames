export const INSTAGRAM_BIO_CHAR_LIMIT = 150;
export const INSTAGRAM_BIO_NEAR_LIMIT_THRESHOLD = 120;

export interface TextMetrics {
  chars: number;
  words: number;
  remaining: number;
  isNearLimit: boolean;
  isOverLimit: boolean;
}

export function countGraphemes(text: string): number {
  if (!text) return 0;
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterCtor = (
      Intl as unknown as {
        Segmenter: new (
          locales?: string | string[],
          options?: { granularity: 'grapheme' }
        ) => { segment: (input: string) => Iterable<{ segment: string }> };
      }
    ).Segmenter;
    let count = 0;
    for (const _seg of new SegmenterCtor(undefined, { granularity: 'grapheme' }).segment(text)) {
      count += 1;
    }
    return count;
  }
  return Array.from(text).length;
}

export function computeTextMetrics(text: string): TextMetrics {
  const chars = countGraphemes(text);
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const remaining = INSTAGRAM_BIO_CHAR_LIMIT - chars;
  const isOverLimit = chars > INSTAGRAM_BIO_CHAR_LIMIT;
  const isNearLimit = !isOverLimit && chars >= INSTAGRAM_BIO_NEAR_LIMIT_THRESHOLD;

  return {
    chars,
    words,
    remaining,
    isNearLimit,
    isOverLimit,
  };
}
