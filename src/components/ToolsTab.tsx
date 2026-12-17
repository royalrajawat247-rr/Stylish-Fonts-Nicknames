import React, { useMemo, useState } from 'react';
import {
  Binary,
  Bookmark,
  Check,
  Copy,
  Eye,
  Gamepad2,
  ImageDown,
  Instagram,
  Repeat,
  Share2,
  Shield,
  Space,
  Trash2,
  Zap,
} from 'lucide-react';
import { buildWhatsAppShareUrl } from '../utils/nicknameGenerator';
import {
  decodeBinary,
  decodeMorse,
  encodeBinary,
  encodeMorse,
  formatInstagramInvisibleBreaks,
  generateClanHandles,
  generateZalgoText,
  repeatStyledText,
  type RepeatSeparator,
} from '../utils/offlineTools';
import type { BadgeExportItem, Language, SavedFavoriteItem } from '../types';
import { Glossy3DRREmblem } from './Glossy3DRREmblem';

interface ToolsTabProps {
  lang: Language;
  defaultPreviewText: string;
  favorites: SavedFavoriteItem[];
  onCopyText: (value: string, label: string) => void;
  onToggleFavorite: (item: Omit<SavedFavoriteItem, 'id' | 'createdAt'>) => void;
  onDeleteFavorite: (id: string) => void;
  onExportPng: (items: BadgeExportItem[]) => void;
  onFeedback: () => void;
}

const BLANK_AD_SRCDOC = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 300px;
        height: 250px;
        background: transparent;
        overflow: hidden;
      }
    </style>
  </head>
  <body></body>
</html>`;

const INSTA_BIO_PRESETS = [
  { label: { en: '✨ Digital Creator & Gamer', hi: '✨ डिजिटल क्रिएटर और गेमर' }, bio: '✨ 𝒟𝒾𝑔𝒾𝓉𝒶𝓁 𝒞𝓇ℯ𝒶𝓉ℴ𝓇\n🎮 𝐵𝐺𝑀𝐼 / 𝒱𝒶𝓁ℴ 𝑃𝑟ℴ\n📍 𝐿𝑢𝑐𝑘𝑛ℴ𝓌, 𝐼𝑛𝒹𝒾𝒶' },
  { label: { en: '👑 Royal Creator & Tech', hi: '👑 रॉयल क्रिएटर और टेक' }, bio: '♛ 𝐑𝐨𝐲𝐚𝐥 𝐂𝐫𝐞𝐚𝐭𝐨𝐫 ♛\n✦ Gaming & Tech\n✦ DM for Collabs' },
  { label: { en: '🔥 FF / BGMI Esports Pro', hi: '🔥 FF / BGMI ईस्पोर्ट्स प्रो' }, bio: '🔥 𝐄𝐬𝐩𝐨𝐫𝐭𝐬 𝐀𝐭𝐡𝐥𝐞𝐭𝐞\n⚔ 999+ Free Fire\n🚀 Grind Never Stops' },
  { label: { en: '💫 Aesthetic Vibes & Music', hi: '💫 एस्थेटिक वाइब्स और म्यूजिक' }, bio: '💫 𝒜ℯ𝓈𝓉𝒽ℯ𝓉𝒾𝒸 𝒱𝒾𝒷ℯ𝓈\n🎧 𝑀𝓊𝓈𝒾𝒸 & 𝐴𝓇𝓉\n☕ 𝐶𝑜𝒻𝒻ℯℯ 𝐿𝑜𝓋ℯ𝓇' },
];

export const ToolsTab: React.FC<ToolsTabProps> = ({
  lang,
  favorites,
  onCopyText,
  onToggleFavorite,
  onDeleteFavorite,
  onExportPng,
  onFeedback,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Tool 1: Live Profile & Game Lobby Preview Card
  const [previewMode, setPreviewMode] = useState<'insta' | 'lobby'>('insta');
  const [previewName, setPreviewName] = useState<string>('RR Tech Labs');
  const [previewHandle, setPreviewHandle] = useState<string>('rrtechlabs_official');
  const [previewPosts, setPreviewPosts] = useState<string>('4');
  const [previewFollowers, setPreviewFollowers] = useState<string>('65+');
  const [previewFollowing, setPreviewFollowing] = useState<string>('100%');
  const [editingStat, setEditingStat] = useState<'posts' | 'followers' | 'following' | null>(null);
  const [previewBio, setPreviewBio] = useState<string>(
    '✨ 𝒟𝒾𝑔𝒾𝓉𝒶𝓁 𝒞𝓇ℯ𝒶𝓉ℴ𝓇\n🎮 𝐵𝐺𝑀𝐼 / 𝐹𝐹 𝑃𝑟𝑜\n📍 𝐿𝑢𝑐𝑘𝑛𝑜𝑤, 𝐼𝑛𝑑𝑖𝑎'
  );
  const [lobbyClan, setLobbyClan] = useState<string>('ɪɴᴅ・PRO');

  // Tool 2: Instagram Invisible Line-Break & Bio Spacer
  const [bioInput, setBioInput] = useState<string>(
    '♛ 𝐑𝐨𝐲𝐚𝐥 𝐂𝐫𝐞𝐚𝐭𝐨𝐫 ♛\n\n✦ Gaming & Tech\n\n✦ DM for Collabs'
  );

  // Tool 3: Smart Text Repeater (1 to 500x)
  const [repeatInput, setRepeatInput] = useState<string>('❤️ 𝐒𝐭𝐲𝐥𝐢𝐬𝐡');
  const [repeatCount, setRepeatCount] = useState<number>(10);
  const [repeatSep, setRepeatSep] = useState<RepeatSeparator>('newline');

  // Tool 4 (Futuristic 1): Glitch / Zalgo Cyber Text Mixer (1 to 10)
  const [zalgoInput, setZalgoInput] = useState<string>('CYBER KNIGHT');
  const [zalgoIntensity, setZalgoIntensity] = useState<number>(4);

  // Tool 5 (Futuristic 2): Secret Morse Code & Binary 2-Way Translator
  const [cipherMode, setCipherMode] = useState<'morse' | 'binary'>('morse');
  const [cipherPlain, setCipherPlain] = useState<string>('RR TECH 99');
  const [cipherEncoded, setCipherEncoded] = useState<string>(() => encodeMorse('RR TECH 99'));

  // Tool 6 (Futuristic 3): Instant Clan Tag & Handle Combiner (12 ready handles)
  const [clanBaseName, setClanBaseName] = useState<string>('Shadow');

  const formattedBio = useMemo(() => formatInstagramInvisibleBreaks(bioInput), [bioInput]);
  const repeatedOutput = useMemo(
    () => repeatStyledText(repeatInput, repeatCount, repeatSep),
    [repeatInput, repeatCount, repeatSep]
  );
  const zalgoOutput = useMemo(
    () => generateZalgoText(zalgoInput, zalgoIntensity),
    [zalgoInput, zalgoIntensity]
  );
  const clanHandles = useMemo(() => generateClanHandles(clanBaseName), [clanBaseName]);
  const savedSet = useMemo(() => new Set(favorites.map((f) => f.text)), [favorites]);

  const markCopied = (id: string) => {
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  const handleCopySaved = (item: SavedFavoriteItem) => {
    onCopyText(item.text, item.label);
    markCopied(item.id);
  };

  const handleWhatsAppLinkClick = (text: string, label: string) => {
    onFeedback();
    navigator.clipboard?.writeText(text).catch(() => {});
    onCopyText(text, label);
  };

  const handleCipherModeSwitch = (nextMode: 'morse' | 'binary') => {
    onFeedback();
    setCipherMode(nextMode);
    setCipherEncoded(nextMode === 'morse' ? encodeMorse(cipherPlain) : encodeBinary(cipherPlain));
  };

  const handleCipherPlainChange = (nextPlain: string) => {
    setCipherPlain(nextPlain);
    setCipherEncoded(cipherMode === 'morse' ? encodeMorse(nextPlain) : encodeBinary(nextPlain));
  };

  const handleCipherEncodedChange = (nextEncoded: string) => {
    setCipherEncoded(nextEncoded);
    setCipherPlain(cipherMode === 'morse' ? decodeMorse(nextEncoded) : decodeBinary(nextEncoded));
  };

  return (
    <div className="space-y-3.5">
      {/* 1. Saved Favorites at Top of Tools Tab */}
      <section className="rr-glass-card rounded-2xl p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {lang === 'en' ? 'Saved Favorites' : 'सेव किए गए पसंदीदा'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              {favorites.length}{' '}
              {lang === 'en'
                ? 'saved offline on this device · 1-tap Copy, WhatsApp Share, or Delete'
                : 'आपके डिवाइस में ऑफलाइन सेव · 1-टैप कॉपी, WhatsApp शेयर या डिलीट'}
            </p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div
            data-testid="saved-empty-state"
            className="mt-3 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center dark:border-white/20"
          >
            <Bookmark width={20} height={20} className="h-5 w-5 text-orange-500" />
            <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
              {lang === 'en' ? 'No Saved Favorites Yet' : 'अभी कोई पसंदीदा सेव नहीं है'}
            </div>
            <p className="mt-1 max-w-md text-xs text-slate-500 dark:text-slate-300">
              {lang === 'en'
                ? 'Tap Save on any style inside Fonts, Nicknames, or Clan Handle Combiner to manage them here.'
                : 'अपने पसंदीदा फ़ॉन्ट व गेमर टैग यहाँ रखने के लिए Save दबाएं।'}
            </p>
          </div>
        ) : (
          <div data-testid="saved-favorites-list" className="mt-3 space-y-2">
            {favorites.map((item) => {
              const justCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  data-testid={`saved-item-${item.id}`}
                  className="rr-result-card rr-glass-tile flex flex-col gap-2 rounded-xl p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-300">
                      <span>{item.label}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.kind === 'font'
                          ? lang === 'en'
                            ? 'Font'
                            : 'फ़ॉन्ट'
                          : lang === 'en'
                          ? 'Nickname'
                          : 'निकनेम'}
                      </span>
                    </div>
                    <div className="mt-0.5 break-all text-base font-semibold text-slate-900 dark:text-white">
                      {item.text}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopySaved(item)}
                      aria-label={`${lang === 'en' ? 'Copy' : 'कॉपी'} ${item.label}`}
                      className="inline-flex h-10 items-center gap-1 rounded-lg bg-orange-600 px-3 text-xs font-bold text-white hover:bg-orange-500"
                    >
                      {justCopied ? (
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
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onFeedback();
                        onExportPng([
                          { id: item.id, label: item.label, output: item.text },
                        ]);
                      }}
                      aria-label={`${lang === 'en' ? 'Export PNG badge' : 'PNG बैज एक्सपोर्ट'}: ${item.label}`}
                      title={lang === 'en' ? 'Export PNG Badge' : 'PNG बैज डाउनलोड'}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white/80 text-purple-600 hover:border-purple-500 dark:border-white/15 dark:bg-black/45 dark:text-purple-400"
                    >
                      <ImageDown width={16} height={16} className="h-4 w-4" />
                    </button>

                    <a
                      href={buildWhatsAppShareUrl(item.text)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleWhatsAppLinkClick(item.text, item.label)}
                      aria-label={`${lang === 'en' ? 'Share on WhatsApp' : 'WhatsApp पर शेयर करें'}: ${item.label}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white/80 text-emerald-600 hover:border-emerald-500 dark:border-white/15 dark:bg-black/45 dark:text-emerald-400"
                    >
                      <Share2 width={16} height={16} className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        onFeedback();
                        onDeleteFavorite(item.id);
                      }}
                      aria-label={`${lang === 'en' ? 'Delete' : 'हटाएं'} ${item.label}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white/80 text-rose-600 hover:border-rose-500 dark:border-white/15 dark:bg-black/45 dark:text-rose-400"
                    >
                      <Trash2 width={16} height={16} className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 2. Tool 1: Live Profile & Game Lobby Preview Card */}
      <section
        data-testid="tool-profile-preview"
        className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Eye width={16} height={16} className="h-4 w-4 shrink-0 text-orange-500" />
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'en'
                  ? 'Live Profile & Game Lobby Preview Card'
                  : 'लाइव प्रोफ़ाइल व गेम लॉबी प्रीव्यू कार्ड'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-300">
                {lang === 'en'
                  ? 'Preview any styled name or bio inside a realistic dark Instagram Bio or BGMI/FF lobby tag card.'
                  : 'कॉपी करने से पहले इंस्टाग्राम बायो या BGMI/FF लॉबी कार्ड में अपना नाम देखें।'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white/60 p-1 dark:border-white/15 dark:bg-black/40">
            <button
              type="button"
              data-testid="preview-mode-insta"
              onClick={() => {
                onFeedback();
                setPreviewMode('insta');
              }}
              aria-pressed={previewMode === 'insta'}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-bold transition-colors ${
                previewMode === 'insta'
                  ? 'bg-orange-600 text-white'
                  : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <Instagram width={14} height={14} className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Insta Bio' : 'इंस्टा बायो'}</span>
            </button>
            <button
              type="button"
              data-testid="preview-mode-lobby"
              onClick={() => {
                onFeedback();
                setPreviewMode('lobby');
              }}
              aria-pressed={previewMode === 'lobby'}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-bold transition-colors ${
                previewMode === 'lobby'
                  ? 'bg-orange-600 text-white'
                  : 'text-slate-700 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              <Gamepad2 width={14} height={14} className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'BGMI / FF Lobby' : 'BGMI / FF लॉबी'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-start">
          {/* Controls */}
          <div className="space-y-2.5 lg:col-span-6">
            <div>
              <label
                htmlFor="preview-name-input"
                className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
              >
                {previewMode === 'insta'
                  ? lang === 'en'
                    ? 'Styled Display Name'
                    : 'स्टाइलिश नाम'
                  : lang === 'en'
                  ? 'Styled Player Tag'
                  : 'स्टाइलिश प्लेयर टैग'}
              </label>
              <input
                id="preview-name-input"
                data-testid="preview-name-input"
                type="text"
                value={previewName}
                onChange={(e) => setPreviewName(e.target.value)}
                className="h-10 w-full rounded-xl border border-slate-300 bg-white/80 px-3 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
              />
            </div>

            {previewMode === 'insta' ? (
              <>
                <div>
                  <label
                    htmlFor="preview-handle-input"
                    className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                  >
                    {lang === 'en' ? 'Username Handle' : 'यूज़रनेम हैंडल'}
                  </label>
                  <input
                    id="preview-handle-input"
                    type="text"
                    value={previewHandle}
                    onChange={(e) => setPreviewHandle(e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-300 bg-white/80 px-3 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
                  />
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label
                      htmlFor="preview-bio-input"
                      className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                    >
                      {lang === 'en' ? 'Bio Lines Preview' : 'बायो टेक्स्ट'}
                    </label>
                    <select
                      aria-label={lang === 'en' ? 'Choose Bio Template' : 'बायो टेम्पलेट चुनें'}
                      onChange={(e) => {
                        const idx = Number(e.target.value);
                        if (!Number.isNaN(idx) && INSTA_BIO_PRESETS[idx]) {
                          onFeedback();
                          setPreviewBio(INSTA_BIO_PRESETS[idx].bio);
                        }
                      }}
                      defaultValue=""
                      className="h-7 rounded-lg border border-slate-300 bg-white/80 px-2 text-[11px] font-bold text-slate-700 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/60 dark:text-slate-200"
                    >
                      <option value="" disabled>
                        {lang === 'en' ? '✨ Select Bio Template...' : '✨ बायो टेम्पलेट चुनें...'}
                      </option>
                      {INSTA_BIO_PRESETS.map((p, idx) => (
                        <option key={idx} value={idx}>
                          {p.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    id="preview-bio-input"
                    rows={3}
                    value={previewBio}
                    onChange={(e) => setPreviewBio(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white/80 p-2.5 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
                  />
                </div>


              </>
            ) : (
              <div>
                <label
                  htmlFor="preview-clan-input"
                  className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
                >
                  {lang === 'en' ? 'Squad / Guild Tag' : 'स्क्वाड / गिल्ड टैग'}
                </label>
                <input
                  id="preview-clan-input"
                  type="text"
                  value={lobbyClan}
                  onChange={(e) => setLobbyClan(e.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-300 bg-white/80 px-3 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
                />
              </div>
            )}

            {favorites.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                  {lang === 'en' ? 'Load Saved:' : 'सेव्ड लोड:'}
                </span>
                {favorites.slice(0, 3).map((fav) => (
                  <button
                    key={fav.id}
                    type="button"
                    onClick={() => {
                      onFeedback();
                      setPreviewName(fav.text);
                    }}
                    className="max-w-[140px] truncate rounded-lg border border-slate-200 bg-white/65 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:border-orange-500 dark:border-white/15 dark:bg-black/45 dark:text-slate-200"
                  >
                    {fav.text}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Realistic Dark Mockup Card */}
          <div className="lg:col-span-6">
            {previewMode === 'insta' ? (
              <div
                data-testid="insta-mockup-card"
                className="rounded-xl border border-purple-500/30 bg-zinc-950/85 p-4 text-white shadow-lg"
              >
                <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
                  <span className="truncate text-xs font-bold tracking-tight">
                    @{previewHandle || 'rrtechlabs_official'}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-4">
                  <Glossy3DRREmblem size="md" />
                  <div className="grid flex-1 grid-cols-3 text-center tabular-nums">
                    <div
                      onClick={() => setEditingStat('posts')}
                      className="cursor-pointer rounded p-1 transition-colors hover:bg-white/5"
                      title={lang === 'en' ? 'Tap to edit Live Apps' : 'बदलने के लिए टैप करें'}
                    >
                      {editingStat === 'posts' ? (
                        <input
                          type="text"
                          autoFocus
                          value={previewPosts}
                          onChange={(e) => setPreviewPosts(e.target.value)}
                          onBlur={() => setEditingStat(null)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') setEditingStat(null);
                          }}
                          className="mx-auto w-12 rounded border border-orange-500 bg-zinc-900 px-1 text-center text-xs font-bold text-white outline-none"
                        />
                      ) : (
                        <div className="text-sm font-bold">{previewPosts || '0'}</div>
                      )}
                      <div className="text-[10px] text-zinc-400">
                        {lang === 'en' ? 'Live Apps' : 'लाइव ऐप्स'}
                      </div>
                    </div>
                    <div
                      onClick={() => setEditingStat('followers')}
                      className="cursor-pointer rounded p-1 transition-colors hover:bg-white/5"
                      title={lang === 'en' ? 'Tap to edit Font Styles' : 'बदलने के लिए टैप करें'}
                    >
                      {editingStat === 'followers' ? (
                        <input
                          type="text"
                          autoFocus
                          value={previewFollowers}
                          onChange={(e) => setPreviewFollowers(e.target.value)}
                          onBlur={() => setEditingStat(null)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') setEditingStat(null);
                          }}
                          className="mx-auto w-12 rounded border border-orange-500 bg-zinc-900 px-1 text-center text-xs font-bold text-white outline-none"
                        />
                      ) : (
                        <div className="text-sm font-bold">{previewFollowers || '0'}</div>
                      )}
                      <div className="text-[10px] text-zinc-400">
                        {lang === 'en' ? 'Font Styles' : 'फ़ॉन्ट स्टाइल्स'}
                      </div>
                    </div>
                    <div
                      onClick={() => setEditingStat('following')}
                      className="cursor-pointer rounded p-1 transition-colors hover:bg-white/5"
                      title={lang === 'en' ? 'Tap to edit Offline Free' : 'बदलने के लिए टैप करें'}
                    >
                      {editingStat === 'following' ? (
                        <input
                          type="text"
                          autoFocus
                          value={previewFollowing}
                          onChange={(e) => setPreviewFollowing(e.target.value)}
                          onBlur={() => setEditingStat(null)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') setEditingStat(null);
                          }}
                          className="mx-auto w-12 rounded border border-orange-500 bg-zinc-900 px-1 text-center text-xs font-bold text-white outline-none"
                        />
                      ) : (
                        <div className="text-sm font-bold">{previewFollowing || '0'}</div>
                      )}
                      <div className="text-[10px] text-zinc-400">
                        {lang === 'en' ? 'Offline Free' : 'ऑफलाइन फ्री'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-1">
                  <div className="break-all text-sm font-bold text-white">
                    {previewName || 'RR Tech Labs'}
                  </div>
                  <div className="whitespace-pre-line break-words text-xs leading-relaxed text-zinc-300">
                    {previewBio}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const combined = `${previewName}\n${previewBio}`;
                      onCopyText(combined, lang === 'en' ? 'Insta Bio' : 'इंस्टा बायो');
                      markCopied('preview-insta');
                    }}
                    className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-600 text-xs font-bold text-white hover:bg-sky-500"
                  >
                    {copiedId === 'preview-insta' ? (
                      <Check width={14} height={14} className="h-3.5 w-3.5" />
                    ) : (
                      <Copy width={14} height={14} className="h-3.5 w-3.5" />
                    )}
                    <span>{lang === 'en' ? 'Copy Name + Bio' : 'नाम + बायो कॉपी'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div
                data-testid="lobby-mockup-card"
                className="rounded-xl border border-amber-500/35 bg-zinc-950/85 p-4 text-white shadow-lg"
              >
                <div className="flex items-center justify-between text-[11px] text-amber-300">
                  <span className="font-bold">
                    {lang === 'en' ? 'BGMI / FF SQUAD LOBBY' : 'BGMI / FF स्क्वाड लॉबी'}
                  </span>
                  <span className="tabular-nums">LV. 78 · ACE</span>
                </div>

                <div className="mt-3 flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 text-sm font-extrabold text-white">
                    ♛
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold text-amber-400">
                      {lobbyClan || 'PRO'}
                    </div>
                    <div className="break-all text-base font-bold text-white">
                      {previewName || 'Shadow'}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-zinc-400 tabular-nums">
                  <span>K/D 4.85</span>
                  <span>{lang === 'en' ? 'Ready for Match' : 'मैच के लिए तैयार'}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onCopyText(previewName, lang === 'en' ? 'Lobby Tag' : 'लॉबी टैग');
                    markCopied('preview-lobby');
                  }}
                  className="mt-3 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-orange-600 text-xs font-bold text-white hover:bg-orange-500"
                >
                  {copiedId === 'preview-lobby' ? (
                    <Check width={14} height={14} className="h-3.5 w-3.5" />
                  ) : (
                    <Copy width={14} height={14} className="h-3.5 w-3.5" />
                  )}
                  <span>{lang === 'en' ? 'Copy Player Tag' : 'प्लेयर टैग कॉपी करें'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Tool 2: Instagram Invisible Line-Break & Bio Spacer */}
      <section
        data-testid="tool-insta-spacer"
        className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-3"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Space width={16} height={16} className="h-4 w-4 shrink-0 text-sky-500" />
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'en'
                  ? 'Instagram Invisible Line-Break & Bio Spacer'
                  : 'इंस्टाग्राम इनविजिबल लाइन-ब्रेक व बायो स्पेसर'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-300">
                {lang === 'en'
                  ? 'Converts blank lines into invisible Unicode Braille blanks (U+2800) so Instagram preserves clean spacing.'
                  : 'खाली लाइनों को असली यूनिकोड (U+2800) में बदलता है ताकि इंस्टाग्राम बायो में लाइन-ब्रेक न हटे।'}
              </p>
            </div>
          </div>
          <span className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-300 tabular-nums">
            {formattedBio.length}/150
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <label
              htmlFor="bio-spacer-input"
              className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {lang === 'en' ? 'Write Multi-Line Bio (press Enter for blank lines)' : 'बायो लिखें (खाली लाइन के लिए Enter दबाएं)'}
            </label>
            <textarea
              id="bio-spacer-input"
              data-testid="bio-spacer-input"
              rows={5}
              value={bioInput}
              onChange={(e) => setBioInput(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white/80 p-3 text-xs leading-relaxed text-slate-900 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
            />
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white/60 p-3 dark:border-white/15 dark:bg-black/40">
            <div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                {lang === 'en' ? 'Instagram-Safe Output (U+2800 Applied)' : 'इंस्टाग्राम-सेफ आउटपुट (U+2800)'}
              </div>
              <pre
                data-testid="bio-spacer-output"
                className="mt-1.5 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-slate-900 dark:text-white"
              >
                {formattedBio}
              </pre>
            </div>

            <button
              type="button"
              data-testid="copy-bio-spacer-btn"
              onClick={() => {
                onCopyText(formattedBio, lang === 'en' ? 'Instagram Bio' : 'इंस्टा बायो');
                markCopied('bio-spacer');
              }}
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-orange-600 px-3 text-xs font-bold text-white hover:bg-orange-500"
            >
              {copiedId === 'bio-spacer' ? (
                <>
                  <Check width={14} height={14} className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Copied with Invisible Breaks' : 'कॉपी हो गया'}</span>
                </>
              ) : (
                <>
                  <Copy width={14} height={14} className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Copy Bio with Invisible Line-Breaks' : 'बायो कॉपी करें'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 4. Tool 3: Smart Text Repeater (1 to 500x) */}
      <section
        data-testid="tool-text-repeater"
        className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-3"
      >
        <div className="flex items-center gap-2">
          <Repeat width={16} height={16} className="h-4 w-4 shrink-0 text-emerald-500" />
          <div>
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {lang === 'en' ? 'Smart Text Repeater (1 to 500x)' : 'स्मार्ट टेक्स्ट रिपीटर (1 से 500x)'}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-300">
              {lang === 'en'
                ? 'Repeat any stylish name, heart, or wish up to 500 times with newline or space separator.'
                : 'किसी भी स्टाइलिश नाम, दिल या शुभकामना को 500 बार तक दोहराएं।'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <label
              htmlFor="repeater-text-input"
              className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {lang === 'en' ? 'Text or Emoji to Repeat' : 'दोहराने वाला टेक्स्ट'}
            </label>
            <input
              id="repeater-text-input"
              data-testid="repeater-text-input"
              type="text"
              value={repeatInput}
              onChange={(e) => setRepeatInput(e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-300 bg-white/80 px-3 text-xs font-medium text-slate-900 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
            />
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="repeater-count-input"
              className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {lang === 'en' ? 'Repeat Count (1-500)' : 'गिनती (1-500)'}
            </label>
            <input
              id="repeater-count-input"
              data-testid="repeater-count-input"
              type="number"
              min={1}
              max={500}
              value={repeatCount}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                setRepeatCount(Number.isNaN(parsed) ? 1 : Math.max(1, Math.min(500, parsed)));
              }}
              className="tabular-nums h-10 w-full rounded-xl border border-slate-300 bg-white/80 px-3 text-xs font-bold text-slate-900 focus:border-orange-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
            />
          </div>

          <div className="sm:col-span-3">
            <span className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {lang === 'en' ? 'Separator' : 'विभाजक'}
            </span>
            <div className="grid h-10 grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white/60 p-1 dark:border-white/15 dark:bg-black/40">
              {(
                [
                  { id: 'newline', label: { en: 'Line', hi: 'लाइन' } },
                  { id: 'space', label: { en: 'Space', hi: 'स्पेस' } },
                  { id: 'none', label: { en: 'None', hi: 'कोई नहीं' } },
                ] as const
              ).map((sep) => (
                <button
                  key={sep.id}
                  type="button"
                  onClick={() => {
                    onFeedback();
                    setRepeatSep(sep.id);
                  }}
                  aria-pressed={repeatSep === sep.id}
                  className={`rounded-lg text-[11px] font-bold transition-colors ${
                    repeatSep === sep.id
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {sep.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Repeat Count Chips */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {[5, 10, 25, 50, 100, 500].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                onFeedback();
                setRepeatCount(preset);
              }}
              className={`tabular-nums h-8 shrink-0 rounded-lg border px-2.5 text-xs font-bold ${
                repeatCount === preset
                  ? 'border-orange-500 bg-orange-600 text-white'
                  : 'border-slate-200 bg-white/65 text-slate-700 hover:border-orange-400 dark:border-white/15 dark:bg-black/40 dark:text-slate-200'
              }`}
            >
              {preset}x
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white/60 p-3 dark:border-white/15 dark:bg-black/40">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-300 tabular-nums">
            <span>{lang === 'en' ? 'Repeated Preview' : 'रिपीटेड प्रीव्यू'}</span>
            <span>
              {repeatCount}x · {repeatedOutput.length} {lang === 'en' ? 'chars' : 'अक्षर'}
            </span>
          </div>
          <div
            data-testid="repeater-output"
            className="mt-1.5 max-h-28 overflow-y-auto whitespace-pre-wrap break-all text-xs leading-relaxed text-slate-900 dark:text-white"
          >
            {repeatedOutput}
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              data-testid="copy-repeater-btn"
              onClick={() => {
                onCopyText(repeatedOutput, `${repeatCount}x Text`);
                markCopied('repeater');
              }}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-orange-600 px-3 text-xs font-bold text-white hover:bg-orange-500"
            >
              {copiedId === 'repeater' ? <Check width={14} height={14} className="h-3.5 w-3.5" /> : <Copy width={14} height={14} className="h-3.5 w-3.5" />}
              <span>{lang === 'en' ? 'Copy Repeated Text' : 'कॉपी करें'}</span>
            </button>
            <a
              href={buildWhatsAppShareUrl(repeatedOutput)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsAppLinkClick(repeatedOutput, `${repeatCount}x Text`)}
              aria-label={lang === 'en' ? 'Share repeated text on WhatsApp' : 'WhatsApp पर शेयर करें'}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white/80 px-3.5 text-xs font-bold text-emerald-600 hover:border-emerald-500 dark:border-white/15 dark:bg-black/45 dark:text-emerald-400"
            >
              <Share2 width={14} height={14} className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. Futuristic Tool 1: Glitch / Zalgo Cyber Text Mixer (Intensity 1-10) */}
      <section
        data-testid="tool-zalgo-mixer"
        className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Zap width={16} height={16} className="h-4 w-4 shrink-0 text-purple-500" />
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'en'
                  ? 'Glitch / Zalgo Cyber Text Mixer'
                  : 'ग्लिच / ज़ाल्गो साइबर टेक्स्ट मिक्सर'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-300">
                {lang === 'en'
                  ? 'Control top, mid, and bottom combining Unicode diacritics from subtle (1) to extreme (10).'
                  : 'लेवल 1 से 10 तक ग्लिच यूनिकोड इफेक्ट जोड़ें और 1-टैप में कॉपी करें।'}
              </p>
            </div>
          </div>
          <span
            data-testid="zalgo-intensity-value"
            className="tabular-nums shrink-0 text-xs font-extrabold text-purple-600 dark:text-purple-300"
          >
            {zalgoIntensity}/10
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="space-y-2.5">
            <div>
              <label
                htmlFor="zalgo-text-input"
                className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
              >
                {lang === 'en' ? 'Base Text' : 'टेक्स्ट लिखें'}
              </label>
              <input
                id="zalgo-text-input"
                data-testid="zalgo-text-input"
                type="text"
                value={zalgoInput}
                onChange={(e) => setZalgoInput(e.target.value)}
                placeholder="CYBER KNIGHT"
                className="h-10 w-full rounded-xl border border-slate-300 bg-white/80 px-3 text-xs font-medium text-slate-900 focus:border-purple-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                <label htmlFor="zalgo-intensity-slider">
                  {lang === 'en' ? 'Glitch Intensity (1 to 10)' : 'ग्लिच तीव्रता (1 से 10)'}
                </label>
                <span className="tabular-nums text-purple-600 dark:text-purple-300">
                  {zalgoIntensity}
                </span>
              </div>
              <input
                id="zalgo-intensity-slider"
                data-testid="zalgo-intensity-slider"
                type="range"
                min={1}
                max={10}
                step={1}
                value={zalgoIntensity}
                onChange={(e) => setZalgoIntensity(Number(e.target.value))}
                className="mt-1.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-300 accent-purple-500 dark:bg-zinc-700"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white/60 p-3 dark:border-white/15 dark:bg-black/40">
            <div>
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                {lang === 'en' ? 'Glitch Cyber Output' : 'ग्लिच आउटपुट'}
              </div>
              <div
                data-testid="zalgo-output"
                className="mt-2 min-h-[48px] break-all py-1 text-base font-semibold leading-relaxed text-slate-900 dark:text-white"
              >
                {zalgoOutput}
              </div>
            </div>

            <button
              type="button"
              data-testid="copy-zalgo-btn"
              onClick={() => {
                onCopyText(zalgoOutput, lang === 'en' ? 'Zalgo Glitch Text' : 'ग्लिच टेक्स्ट');
                markCopied('zalgo');
              }}
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-purple-600 px-3 text-xs font-bold text-white hover:bg-purple-500"
            >
              {copiedId === 'zalgo' ? <Check width={14} height={14} className="h-3.5 w-3.5" /> : <Copy width={14} height={14} className="h-3.5 w-3.5" />}
              <span>{lang === 'en' ? 'Copy Glitch Text' : 'ग्लिच टेक्स्ट कॉपी'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. Futuristic Tool 2: Secret Morse Code & Binary 2-Way Translator */}
      <section
        data-testid="tool-morse-binary"
        className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Binary width={16} height={16} className="h-4 w-4 shrink-0 text-cyan-500" />
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'en'
                  ? 'Secret Morse Code & Binary Translator'
                  : 'सीक्रेट मोर्स कोड व बाइनरी ट्रांसलेटर'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-300">
                {lang === 'en'
                  ? 'Instant 2-way encoder and decoder: edit either side to translate live.'
                  : 'तुरंत 2-वे ट्रांसलेशन: किसी भी बॉक्स में लिखें और दूसरा तुरंत बदलेगा।'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white/60 p-1 dark:border-white/15 dark:bg-black/40">
            <button
              type="button"
              data-testid="cipher-mode-morse"
              aria-pressed={cipherMode === 'morse'}
              onClick={() => handleCipherModeSwitch('morse')}
              className={`h-8 rounded-md px-2.5 text-xs font-bold transition-colors ${
                cipherMode === 'morse'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {lang === 'en' ? 'Morse Code' : 'मोर्स कोड'}
            </button>
            <button
              type="button"
              data-testid="cipher-mode-binary"
              aria-pressed={cipherMode === 'binary'}
              onClick={() => handleCipherModeSwitch('binary')}
              className={`h-8 rounded-md px-2.5 text-xs font-bold transition-colors ${
                cipherMode === 'binary'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {lang === 'en' ? '8-Bit Binary' : '8-बिट बाइनरी'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white/60 p-3 dark:border-white/15 dark:bg-black/40">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="cipher-plain-input"
                className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
              >
                {lang === 'en' ? 'Plain Text' : 'सामान्य टेक्स्ट'}
              </label>
              <button
                type="button"
                onClick={() => {
                  onCopyText(cipherPlain, lang === 'en' ? 'Decoded Text' : 'डिकोडेड टेक्स्ट');
                  markCopied('cipher-plain');
                }}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-300 bg-white/80 px-2 text-[11px] font-bold text-slate-800 hover:border-cyan-500 dark:border-white/15 dark:bg-black/50 dark:text-white"
              >
                {copiedId === 'cipher-plain' ? <Check width={12} height={12} className="h-3 w-3 text-emerald-500" /> : <Copy width={12} height={12} className="h-3 w-3" />}
                <span>{lang === 'en' ? 'Copy' : 'कॉपी'}</span>
              </button>
            </div>
            <textarea
              id="cipher-plain-input"
              data-testid="cipher-plain-input"
              rows={3}
              value={cipherPlain}
              onChange={(e) => handleCipherPlainChange(e.target.value)}
              placeholder={lang === 'en' ? 'Type secret message...' : 'गुप्त संदेश लिखें...'}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white/85 p-2.5 text-xs font-medium text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-black/50 dark:text-white"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white/60 p-3 dark:border-white/15 dark:bg-black/40">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="cipher-encoded-input"
                className="text-[11px] font-semibold text-slate-600 dark:text-slate-300"
              >
                {cipherMode === 'morse'
                  ? lang === 'en'
                    ? 'Morse Code (.- / ...)'
                    : 'मोर्स कोड (.- / ...)'
                  : lang === 'en'
                  ? '8-Bit Binary (0101...)'
                  : '8-बिट बाइनरी (0101...)'}
              </label>
              <button
                type="button"
                data-testid="copy-cipher-encoded-btn"
                onClick={() => {
                  onCopyText(
                    cipherEncoded,
                    cipherMode === 'morse' ? 'Morse Code' : '8-Bit Binary'
                  );
                  markCopied('cipher-encoded');
                }}
                className="inline-flex h-7 items-center gap-1 rounded-md bg-cyan-600 px-2.5 text-[11px] font-bold text-white hover:bg-cyan-500"
              >
                {copiedId === 'cipher-encoded' ? <Check width={12} height={12} className="h-3 w-3" /> : <Copy width={12} height={12} className="h-3 w-3" />}
                <span>{lang === 'en' ? 'Copy' : 'कॉपी'}</span>
              </button>
            </div>
            <textarea
              id="cipher-encoded-input"
              data-testid="cipher-encoded-input"
              rows={3}
              value={cipherEncoded}
              onChange={(e) => handleCipherEncodedChange(e.target.value)}
              placeholder={cipherMode === 'morse' ? '.-. .-. / - . -.-. ....' : '01010010 01010010'}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white/85 p-2.5 font-mono text-xs font-medium text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-white/15 dark:bg-black/50 dark:text-cyan-200"
            />
          </div>
        </div>
      </section>

      {/* 7. Futuristic Tool 3: Instant Clan Tag & Handle Combiner (12 Ready Handles) */}
      <section
        data-testid="tool-clan-combiner"
        className="rr-glass-card rounded-2xl p-3 sm:p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Shield width={16} height={16} className="h-4 w-4 shrink-0 text-amber-500" />
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'en'
                  ? 'Instant Clan Tag & Handle Combiner'
                  : 'इंस्टेंट क्लैन टैग व हैंडल कंबाइनर'}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-300">
                {lang === 'en'
                  ? 'Combine your base name with YT, OP, FF, X, 999, LIVE tags & Unicode dividers for 12 ready handles.'
                  : 'YT, OP, FF, X, 999, LIVE टैग और यूनिकोड डिवाइडर के साथ तुरंत 12 गेमर हैंडल बनाएं।'}
              </p>
            </div>
          </div>
          <span className="tabular-nums text-[11px] font-bold text-amber-600 dark:text-amber-300">
            12 {lang === 'en' ? 'Handles' : 'हैंडल्स'}
          </span>
        </div>

        <div>
          <label
            htmlFor="clan-base-name-input"
            className="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300"
          >
            {lang === 'en' ? 'Base Gamer Name' : 'आपका गेमर नाम'}
          </label>
          <input
            id="clan-base-name-input"
            data-testid="clan-base-name-input"
            type="text"
            value={clanBaseName}
            onChange={(e) => setClanBaseName(e.target.value)}
            placeholder="Shadow"
            className="h-10 w-full rounded-xl border border-slate-300 bg-white/80 px-3 text-xs font-medium text-slate-900 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-black/45 dark:text-white"
          />
        </div>

        <div
          data-testid="clan-handles-grid"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {clanHandles.map((item) => {
            const isSaved = savedSet.has(item.handle);
            const justCopied = copiedId === `clan-${item.id}`;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white/60 px-3 py-2 dark:border-white/15 dark:bg-black/40"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-bold text-amber-600 dark:text-amber-300">
                    {item.tag}
                  </div>
                  <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                    {item.handle}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      onToggleFavorite({
                        kind: 'nickname',
                        label: `Clan ${item.tag}`,
                        text: item.handle,
                      })
                    }
                    aria-pressed={isSaved}
                    aria-label={`${isSaved ? 'Remove' : 'Save'} ${item.handle}`}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                      isSaved
                        ? 'border-amber-500/60 bg-amber-500/20 text-amber-600 dark:text-amber-300'
                        : 'border-slate-300 bg-white/75 text-slate-600 hover:border-orange-500 dark:border-white/15 dark:bg-black/45 dark:text-slate-300'
                    }`}
                  >
                    <Bookmark width={14} height={14} className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onCopyText(item.handle, `Clan ${item.tag}`);
                      markCopied(`clan-${item.id}`);
                    }}
                    aria-label={`${lang === 'en' ? 'Copy' : 'कॉपी'} ${item.handle}`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg bg-orange-600 px-2.5 text-[11px] font-bold text-white hover:bg-orange-500"
                  >
                    {justCopied ? <Check width={12} height={12} className="h-3 w-3" /> : <Copy width={12} height={12} className="h-3 w-3" />}
                    <span>{justCopied ? (lang === 'en' ? 'Copied' : 'कॉपी') : lang === 'en' ? 'Copy' : 'कॉपी'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Single Blank Centered 300x250 Sponsored Container strictly at very bottom of Tools */}
      <section
        data-testid="sponsored-bottom-slot"
        style={{ margin: '10px auto 4px auto' }}
        className="rr-glass-card flex flex-col items-center justify-center rounded-2xl p-3 sm:p-4"
      >
        <div className="flex flex-col items-center">
          <iframe
            title="Sponsored 300x250 Container"
            data-testid="adsterra-slot-iframe"
            width={300}
            height={250}
            sandbox="allow-scripts"
            srcDoc={BLANK_AD_SRCDOC}
            style={{
              width: 300,
              height: 250,
              background: 'transparent',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 10,
            }}
            className="rr-ad-frame block overflow-hidden"
          />
          <p className="mt-2 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Sponsored · RR Tech Labs
          </p>
        </div>
      </section>
    </div>
  );
};
