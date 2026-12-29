export interface InstaProfileDefaults {
  usernameHandle: string;
  displayName: string;
  categoryLine: string;
  bioLines: string;
  posts: string;
  followers: string;
  following: string;
  linkLabel: string;
  linkUrl: string;
}

export const INSTA_DEFAULT_PROFILE: InstaProfileDefaults = {
  usernameHandle: 'rrtech_labs_official',
  displayName: '❖ RR TECH LABS 🛡️🇮🇳 ❖',
  categoryLine: 'Editor • AI-generated profile',
  bioLines: [
    '🕶 Just a soul with a bit of rock & roll.😎',
    'Exploring LKO, 🏢one street at a time.🌃',
    "I don't follow trends, 🙋I start them. 🏆",
  ].join('\n'),
  posts: '143',
  followers: '3.7K',
  following: '12',
  linkLabel: 'RR Tech Labs • Live Apps',
  linkUrl: 'https://' + 'rr-tech-labs' + '.web.app/',
};

export function normalizeInstaHandle(raw: string): string {
  const cleaned = raw.trim().replace(/^@+/, '');
  return cleaned || INSTA_DEFAULT_PROFILE.usernameHandle;
}

export function buildCombinedInstaBio(
  displayName: string,
  categoryLine: string,
  bioLines: string
): string {
  return [displayName.trim(), categoryLine.trim(), bioLines.trim()]
    .filter((part) => part.length > 0)
    .join('\n');
}

export function isValidLocalAvatarDataUrl(url: string | null): boolean {
  if (!url) return false;
  return url.startsWith('data:image/') && url.length < 6_000_000;
}
