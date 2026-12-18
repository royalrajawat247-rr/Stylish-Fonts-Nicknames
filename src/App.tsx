import React, { useCallback, useEffect, useState } from 'react';
import { Type, Sparkles, Bookmark, Settings } from 'lucide-react';
import { Font3DCanvas, THEME_SCENE_META } from './components/Font3DCanvas';
import { HeaderBar } from './components/HeaderBar';
import { FontsTab } from './components/FontsTab';
import { NicknamesTab } from './components/NicknamesTab';
import { ToolsTab } from './components/ToolsTab';
import { SuiteTab } from './components/SuiteTab';
import { RRHubSheet } from './components/RRHubSheet';
import { PngBadgeModal } from './components/PngBadgeModal';
import { ScrollCubeWave } from './components/ScrollCubeWave';
import { useOnlineStatus } from './hooks/usePWAInstall';
import type { BadgeExportItem, Language, MainTab, SavedFavoriteItem, ThemeSceneId } from './types';

const THEME_SCENES_ORDER: ThemeSceneId[] = [
  'amoled-orbs-brahmand',
  'amoled-emerald-leaves',
  'amoled-galaxy-prism',
  'amoled-crystal-aurora',
];

const LS_KEYS = {
  lang: 'sf_lang',
  scene: 'sf_theme_scene',
  favorites: 'sf_saved_favorites',
  haptic: 'sf_haptic',
  hubSeen: 'sf_hub_seen_v1',
  fontSize: 'sf_output_font_size',
};

function readSavedFavorites(): SavedFavoriteItem[] {
  try {
    const raw = localStorage.getItem(LS_KEYS.favorites);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedFavoriteItem[]) : [];
  } catch {
    return [];
  }
}

function readSavedFontSize(): number {
  try {
    const raw = Number(localStorage.getItem(LS_KEYS.fontSize));
    if (Number.isFinite(raw) && raw >= 13 && raw <= 28) {
      return Math.round(raw);
    }
    return 16;
  } catch {
    return 16;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(LS_KEYS.lang);
    return saved === 'hi' ? 'hi' : 'en';
  });

  const [scene, setScene] = useState<ThemeSceneId>(() => {
    const saved = localStorage.getItem(LS_KEYS.scene) as ThemeSceneId | null;
    return saved && saved in THEME_SCENE_META ? saved : 'amoled-orbs-brahmand';
  });

  const [mainTab, setMainTab] = useState<MainTab>('fonts');
  const [fontText, setFontText] = useState<string>('Stylish Text');
  const [outputFontSize, setOutputFontSize] = useState<number>(readSavedFontSize);
  const [nicknameInput, setNicknameInput] = useState<string>('Shadow');
  const [favorites, setFavorites] = useState<SavedFavoriteItem[]>(readSavedFavorites);

  const [hapticEnabled, setHapticEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem(LS_KEYS.haptic);
    return saved === null ? true : saved === 'true';
  });

  const [hasUnreadBadge, setHasUnreadBadge] = useState<boolean>(
    () => localStorage.getItem(LS_KEYS.hubSeen) !== 'true'
  );

  const [hubOpen, setHubOpen] = useState(false);
  const [pngExportItems, setPngExportItems] = useState<BadgeExportItem[]>([]);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const isOnline = useOnlineStatus();

  const triggerFeedback = useCallback(() => {
    if (hapticEnabled && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(10);
      } catch {
        // Ignore unsupported environments
      }
    }
  }, [hapticEnabled]);

  const showToast = useCallback((msg: string) => {
    setToast({ id: Date.now() + Math.random(), text: msg });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Strictly keep Pure AMOLED Black (#000000) and sync theme-color & multi-color gradient tokens
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.className = 'bg-black text-slate-100 antialiased selection:bg-orange-500/30';

    const [gradFrom, gradVia, gradTo] = THEME_SCENE_META[scene].gradientColors;
    document.documentElement.style.setProperty('--rr-grad-from', gradFrom);
    document.documentElement.style.setProperty('--rr-grad-via', gradVia);
    document.documentElement.style.setProperty('--rr-grad-to', gradTo);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', '#000000');
    }
    localStorage.setItem(LS_KEYS.scene, scene);
  }, [scene]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.lang, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.haptic, String(hapticEnabled));
  }, [hapticEnabled]);

  useEffect(() => {
    localStorage.setItem(LS_KEYS.fontSize, String(outputFontSize));
  }, [outputFontSize]);

  const handleToggleLang = () => {
    triggerFeedback();
    const next: Language = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    showToast(next === 'hi' ? 'भाषा: हिंदी सक्रिय' : 'Language: English active');
  };

  const handleCycleScene = () => {
    triggerFeedback();
    const idx = THEME_SCENES_ORDER.indexOf(scene);
    const nextScene = THEME_SCENES_ORDER[(idx + 1) % THEME_SCENES_ORDER.length];
    setScene(nextScene);
    showToast(THEME_SCENE_META[nextScene].label[lang]);
  };

  const handleOpenHub = () => {
    triggerFeedback();
    setHasUnreadBadge(false);
    localStorage.setItem(LS_KEYS.hubSeen, 'true');
    setHubOpen(true);
  };

  const handleCopyText = async (value: string, label: string) => {
    triggerFeedback();
    try {
      await navigator.clipboard.writeText(value);
      showToast(
        lang === 'en' ? `Copied: ${label}` : `कॉपी हो गया: ${label}`
      );
    } catch {
      showToast(
        lang === 'en' ? `Ready to paste: ${label}` : `कॉपी तैयार: ${label}`
      );
    }
  };

  const handleToggleFavorite = (item: Omit<SavedFavoriteItem, 'id' | 'createdAt'>) => {
    triggerFeedback();
    const existing = favorites.find((f) => f.text === item.text);
    if (existing) {
      setFavorites((prev) => prev.filter((f) => f.id !== existing.id));
      showToast(lang === 'en' ? 'Removed from Saved' : 'सेव से हटाया गया');
    } else {
      const nextItem: SavedFavoriteItem = {
        ...item,
        id: `${item.kind}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
      };
      setFavorites((prev) => [nextItem, ...prev]);
      showToast(lang === 'en' ? 'Saved to Favorites' : 'पसंदीदा में सेव किया गया');
    }
  };

  const handleDeleteFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
    showToast(lang === 'en' ? 'Deleted from Saved' : 'डिलीट किया गया');
  };

  const handleNavigateTab = (tab: MainTab) => {
    setMainTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{
    id: MainTab;
    label: { en: string; hi: string };
    icon: React.ComponentType<{ className?: string; width?: number; height?: number }>;
    badgeCount?: number;
  }> = [
    { id: 'fonts', label: { en: 'Fonts', hi: 'फ़ॉन्ट्स' }, icon: Type },
    { id: 'nicknames', label: { en: 'Nicknames', hi: 'निकनेम' }, icon: Sparkles },
    {
      id: 'tools',
      label: { en: 'Tools', hi: 'सेव्ड व टूल्स' },
      icon: Bookmark,
      badgeCount: favorites.length > 0 ? favorites.length : undefined,
    },
    { id: 'suite', label: { en: 'Settings', hi: 'सेटिंग्स' }, icon: Settings },
  ];

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden ${
        mainTab === 'tools' ? '' : 'pb-24'
      }`}
      style={mainTab === 'tools' ? { paddingBottom: '64px' } : undefined}
    >
      {/* Lively 60fps Low-Battery 3D Canvas Background */}
      <Font3DCanvas key={scene} scene={scene} />

      {/* Scroll-Linked S-Curve Tumbling 3D Cubes Layer (z-index: 1 behind UI) */}
      <ScrollCubeWave />

      <div className="relative z-10">
        <HeaderBar
          lang={lang}
          onToggleLang={handleToggleLang}
          scene={scene}
          onCycleScene={handleCycleScene}
          hasUnreadBadge={hasUnreadBadge}
          onOpenHub={handleOpenHub}
        />

        <main className="mx-auto max-w-5xl px-3 pt-3 sm:px-5">
          {mainTab === 'fonts' && (
            <FontsTab
              lang={lang}
              text={fontText}
              onChangeText={setFontText}
              outputFontSize={outputFontSize}
              onChangeOutputFontSize={setOutputFontSize}
              favorites={favorites}
              onCopyText={handleCopyText}
              onToggleFavorite={handleToggleFavorite}
              onExportPng={(items) => setPngExportItems(items)}
              onOpenNicknames={() => handleNavigateTab('nicknames')}
              onFeedback={triggerFeedback}
            />
          )}

          {mainTab === 'nicknames' && (
            <NicknamesTab
              lang={lang}
              name={nicknameInput}
              onChangeName={setNicknameInput}
              favorites={favorites}
              onCopyText={handleCopyText}
              onToggleFavorite={handleToggleFavorite}
              onExportPng={(items) => setPngExportItems(items)}
              onFeedback={triggerFeedback}
            />
          )}

          {mainTab === 'tools' && (
            <ToolsTab
              lang={lang}
              defaultPreviewText={fontText}
              favorites={favorites}
              onCopyText={handleCopyText}
              onToggleFavorite={handleToggleFavorite}
              onDeleteFavorite={handleDeleteFavorite}
              onExportPng={(items) => setPngExportItems(items)}
              onFeedback={triggerFeedback}
            />
          )}

          {mainTab === 'suite' && (
            <SuiteTab
              lang={lang}
              onToggleLang={handleToggleLang}
              hapticEnabled={hapticEnabled}
              onToggleHaptic={() => {
                const next = !hapticEnabled;
                setHapticEnabled(next);
                if (next && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
                  try {
                    navigator.vibrate(10);
                  } catch {
                    // Ignore
                  }
                }
                showToast(
                  next
                    ? lang === 'en'
                      ? 'Haptic feedback enabled'
                      : 'हैप्टिक फीडबैक चालू'
                    : lang === 'en'
                    ? 'Haptic feedback muted'
                    : 'हैप्टिक फीडबैक बंद'
                );
              }}
              onNotify={showToast}
              onFeedback={triggerFeedback}
            />
          )}
        </main>
      </div>

      {/* Compact Toast Feedback */}
      {toast && (
        <div
          role="status"
          data-testid="status-toast"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-xl border border-white/20 bg-zinc-900/95 px-4 py-2 text-xs font-bold text-white shadow-xl"
        >
          {toast.text}
        </div>
      )}

      {/* Offline Indicator */}
      {!isOnline && (
        <div className="fixed bottom-20 left-3 z-40 rounded-lg bg-amber-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-lg">
          {lang === 'en' ? 'Offline Mode Active' : 'ऑफलाइन मोड सक्रिय'}
        </div>
      )}

      {/* Fixed Bottom Navigation (4 Tabs: Fonts, Nicknames, Tools, Settings) */}
      <nav
        aria-label={lang === 'en' ? 'Primary navigation' : 'मुख्य नेविगेशन'}
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/85 backdrop-blur-md"
      >
        <div className="mx-auto grid h-16 max-w-5xl grid-cols-4 items-center px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = mainTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`nav-tab-${item.id}`}
                onClick={() => {
                  triggerFeedback();
                  handleNavigateTab(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative flex h-full flex-col items-center justify-center gap-1 px-1 transition-colors ${
                  active
                    ? 'text-amber-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <div className="relative">
                  <Icon width={16} height={16} className="h-4 w-4 shrink-0" />
                  {item.badgeCount !== undefined && (
                    <span
                      data-testid="tools-saved-count"
                      className="tabular-nums absolute -right-3 -top-1 text-[10px] font-extrabold text-orange-600 dark:text-amber-400"
                    >
                      {item.badgeCount}
                    </span>
                  )}
                </div>
                <span className="truncate text-[11px] font-bold leading-none whitespace-nowrap">
                  {item.label[lang]}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* RR Tech Labs Hub Sheet */}
      <RRHubSheet
        open={hubOpen}
        lang={lang}
        onClose={() => setHubOpen(false)}
        onNavigateSuite={(t) => handleNavigateTab(t)}
      />

      {/* PNG Badge Exporter Modal */}
      <PngBadgeModal
        open={pngExportItems.length > 0}
        lang={lang}
        items={pngExportItems}
        onRemoveItem={(id) =>
          setPngExportItems((prev) => prev.filter((item) => item.id !== id))
        }
        onClose={() => setPngExportItems([])}
        onDownloaded={(filename) =>
          showToast(
            lang === 'en'
              ? `Downloaded: ${filename}`
              : `डाउनलोड हो गया: ${filename}`
          )
        }
        onFeedback={triggerFeedback}
      />
    </div>
  );
}
