import React, { useRef, useState } from 'react';
import { Camera, Check, Copy, Link2, RotateCcw } from 'lucide-react';
import type { Language } from '../types';
import {
  buildCombinedInstaBio,
  INSTA_DEFAULT_PROFILE,
  isValidLocalAvatarDataUrl,
  normalizeInstaHandle,
} from '../utils/instaProfilePreview';
import { ChromeRRAvatar } from './ChromeRRAvatar';

export const MAIN_SITE_URL = 'https://' + 'rr-tech-labs' + '.web.app/';

export interface RRProfileCardProps {
  lang: Language;
  handle?: string;
  displayName?: string;
  categoryLine?: string;
  bioLines?: string;
  posts?: string;
  followers?: string;
  following?: string;
  linkLabel?: string;
  linkUrl?: string;
  copied?: boolean;
  onChangePosts?: (val: string) => void;
  onChangeFollowers?: (val: string) => void;
  onChangeFollowing?: (val: string) => void;
  onCopyProfile?: (combinedText: string) => void;
  onFeedback?: () => void;
}

export const RRProfileCard: React.FC<RRProfileCardProps> = ({
  lang,
  handle = INSTA_DEFAULT_PROFILE.usernameHandle,
  displayName = INSTA_DEFAULT_PROFILE.displayName,
  categoryLine = INSTA_DEFAULT_PROFILE.categoryLine,
  bioLines = INSTA_DEFAULT_PROFILE.bioLines,
  posts = INSTA_DEFAULT_PROFILE.posts,
  followers = INSTA_DEFAULT_PROFILE.followers,
  following = INSTA_DEFAULT_PROFILE.following,
  linkLabel = INSTA_DEFAULT_PROFILE.linkLabel,
  linkUrl = MAIN_SITE_URL,
  copied = false,
  onChangePosts,
  onChangeFollowers,
  onChangeFollowing,
  onCopyProfile,
  onFeedback,
}) => {
  const avatarFileInputRef = useRef<HTMLInputElement | null>(null);
  const [customAvatarUrl, setCustomAvatarUrl] = useState<string | null>(null);
  const [editingStat, setEditingStat] = useState<'posts' | 'followers' | 'following' | null>(null);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (isValidLocalAvatarDataUrl(result)) {
        setCustomAvatarUrl(result);
        onFeedback?.();
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCopy = () => {
    const combined = buildCombinedInstaBio(displayName, categoryLine, bioLines);
    onCopyProfile?.(combined);
  };

  const safePosts = posts || '0';
  const safeFollowers = followers || '0';
  const safeFollowing = following || '0';

  return (
    <div
      data-testid="insta-mockup-card"
      className="rounded-2xl border border-purple-500/30 bg-[#000000] p-4 text-white shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
    >
      {/* Handle bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <span
          data-testid="insta-preview-handle"
          className="truncate text-[13px] font-extrabold tracking-tight text-white"
        >
          @{normalizeInstaHandle(handle)}
        </span>
        <span className="shrink-0 text-[10px] font-semibold text-slate-400">
          {lang === 'en' ? 'Tap avatar for DP' : 'DP के लिए अवतार टैप करें'}
        </span>
      </div>

      {/* Circular neon-ring 3D chrome RR avatar + 3-column stats row */}
      <div className="mt-3.5 flex items-center gap-4">
        <div className="relative shrink-0">
          <input
            ref={avatarFileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarUpload}
            aria-label={lang === 'en' ? 'Upload local profile photo' : 'लोकल प्रोफ़ाइल फ़ोटो चुनें'}
            className="sr-only"
          />
          <button
            type="button"
            data-testid="insta-avatar-upload-btn"
            onClick={() => {
              onFeedback?.();
              avatarFileInputRef.current?.click();
            }}
            aria-label={
              lang === 'en'
                ? 'Upload local profile photo (on-device only)'
                : 'लोकल प्रोफ़ाइल फ़ोटो अपलोड करें'
            }
            title={
              lang === 'en'
                ? 'Tap to preview your own DP (stays on device)'
                : 'अपनी DP प्रीव्यू करने के लिए टैप करें'
            }
            className="rr-no-glass group relative block rounded-full border-0 bg-transparent p-0 transition-transform active:scale-95"
          >
            <ChromeRRAvatar
              size="lg"
              customAvatarUrl={customAvatarUrl}
              alt={displayName || INSTA_DEFAULT_PROFILE.displayName}
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full border border-white/25 bg-[#0e111a] text-cyan-300 shadow-md transition-colors group-hover:text-white"
            >
              <Camera width={11} height={11} className="h-[11px] w-[11px]" />
            </span>
          </button>
          {customAvatarUrl && (
            <button
              type="button"
              data-testid="insta-avatar-reset-btn"
              onClick={() => {
                onFeedback?.();
                setCustomAvatarUrl(null);
              }}
              aria-label={lang === 'en' ? 'Reset avatar to 3D RR emblem' : 'अवतार रीसेट करें'}
              title={lang === 'en' ? 'Reset to 3D RR Emblem' : '3D RR लोगो पर लौटें'}
              className="rr-no-glass absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/25 bg-zinc-900 text-amber-300 shadow"
            >
              <RotateCcw width={10} height={10} className="h-2.5 w-2.5" />
            </button>
          )}
        </div>

        <div className="grid flex-1 grid-cols-3 text-center tabular-nums">
          <div
            onClick={() => onChangePosts && setEditingStat('posts')}
            className={`rounded-lg p-1 transition-colors ${
              onChangePosts ? 'cursor-pointer hover:bg-white/5' : ''
            }`}
            title={onChangePosts ? (lang === 'en' ? 'Tap to edit posts' : 'बदलने के लिए टैप करें') : undefined}
          >
            {editingStat === 'posts' && onChangePosts ? (
              <input
                type="text"
                autoFocus
                value={posts}
                onChange={(e) => onChangePosts(e.target.value)}
                onBlur={() => setEditingStat(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setEditingStat(null);
                }}
                className="mx-auto w-12 rounded border border-cyan-400 bg-zinc-900 px-1 text-center text-xs font-bold text-white outline-none"
              />
            ) : (
              <div data-testid="insta-stat-posts" className="text-[15px] font-extrabold text-white">
                {safePosts}
              </div>
            )}
            <div className="text-[10.5px] font-medium text-zinc-400">
              {lang === 'en' ? 'posts' : 'पोस्ट्स'}
            </div>
          </div>

          <div
            onClick={() => onChangeFollowers && setEditingStat('followers')}
            className={`rounded-lg p-1 transition-colors ${
              onChangeFollowers ? 'cursor-pointer hover:bg-white/5' : ''
            }`}
            title={
              onChangeFollowers
                ? lang === 'en'
                  ? 'Tap to edit followers'
                  : 'बदलने के लिए टैप करें'
                : undefined
            }
          >
            {editingStat === 'followers' && onChangeFollowers ? (
              <input
                type="text"
                autoFocus
                value={followers}
                onChange={(e) => onChangeFollowers(e.target.value)}
                onBlur={() => setEditingStat(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setEditingStat(null);
                }}
                className="mx-auto w-12 rounded border border-cyan-400 bg-zinc-900 px-1 text-center text-xs font-bold text-white outline-none"
              />
            ) : (
              <div data-testid="insta-stat-followers" className="text-[15px] font-extrabold text-white">
                {safeFollowers}
              </div>
            )}
            <div className="text-[10.5px] font-medium text-zinc-400">
              {lang === 'en' ? 'followers' : 'फ़ॉलोअर्स'}
            </div>
          </div>

          <div
            onClick={() => onChangeFollowing && setEditingStat('following')}
            className={`rounded-lg p-1 transition-colors ${
              onChangeFollowing ? 'cursor-pointer hover:bg-white/5' : ''
            }`}
            title={
              onChangeFollowing
                ? lang === 'en'
                  ? 'Tap to edit following'
                  : 'बदलने के लिए टैप करें'
                : undefined
            }
          >
            {editingStat === 'following' && onChangeFollowing ? (
              <input
                type="text"
                autoFocus
                value={following}
                onChange={(e) => onChangeFollowing(e.target.value)}
                onBlur={() => setEditingStat(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setEditingStat(null);
                }}
                className="mx-auto w-12 rounded border border-cyan-400 bg-zinc-900 px-1 text-center text-xs font-bold text-white outline-none"
              />
            ) : (
              <div data-testid="insta-stat-following" className="text-[15px] font-extrabold text-white">
                {safeFollowing}
              </div>
            )}
            <div className="text-[10.5px] font-medium text-zinc-400">
              {lang === 'en' ? 'following' : 'फ़ॉलोइंग'}
            </div>
          </div>
        </div>
      </div>

      {/* Name, category, bio lines, and external link */}
      <div className="mt-3.5 space-y-1">
        <div
          data-testid="insta-preview-display-name"
          className="break-words text-[13.5px] font-extrabold text-white"
        >
          {displayName || INSTA_DEFAULT_PROFILE.displayName}
        </div>
        {categoryLine.trim().length > 0 && (
          <div
            data-testid="insta-preview-category"
            className="text-[11.5px] font-medium text-zinc-400"
          >
            {categoryLine}
          </div>
        )}
        <div
          data-testid="insta-preview-bio"
          className="whitespace-pre-line break-words pt-0.5 text-[12px] leading-relaxed text-zinc-100"
        >
          {bioLines}
        </div>
        <a
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation();
            onFeedback?.();
          }}
          data-testid="insta-preview-link"
          className="inline-flex items-center gap-1.5 pt-1 text-[12px] font-semibold text-sky-400 transition-colors hover:text-sky-300 hover:underline"
        >
          <Link2 width={13} height={13} className="h-3.5 w-3.5 shrink-0" />
          <span>{linkLabel}</span>
        </a>
      </div>

      {/* Full-width Copy Name + Bio button */}
      {onCopyProfile && (
        <div className="mt-3.5">
          <button
            type="button"
            data-testid="copy-insta-preview-btn"
            onClick={handleCopy}
            className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold text-white"
          >
            {copied ? (
              <Check width={14} height={14} className="h-3.5 w-3.5 text-emerald-300" />
            ) : (
              <Copy width={14} height={14} className="h-3.5 w-3.5 text-cyan-300" />
            )}
            <span>{lang === 'en' ? 'Copy Name + Bio' : 'नाम + बायो कॉपी'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
