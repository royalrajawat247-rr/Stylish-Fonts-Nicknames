import React, { useCallback, useEffect, useState } from 'react';
import { Font3DCanvas, THEME_SCENE_META } from './components/Font3DCanvas';
import { HeaderBar } from './components/HeaderBar';
import { FontsTab } from './components/FontsTab';
import { NicknamesTab } from './components/NicknamesTab';
import { ToolsTab } from './components/ToolsTab';
import { SuiteTab } from './components/SuiteTab';
import { RRHubSheet } from './components/RRHubSheet';
import { PngBadgeModal } from './components/PngBadgeModal';
import { ScrollCubeWave } from './components/ScrollCubeWave';
import { NavDockIcon } from './components/NavDockIcons';
import { SplashScreen } from './components/SplashScreen';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { useOnlineStatus } from './hooks/usePWAInstall';
import {
  clampGlowIntensity,
  GLOW_STORAGE_KEY,
  glowIntensityToMultiplier,
  readStoredGlowIntensity,
} from './utils/glowSettings';
import { computeRippleGeometry } from './utils/liquidRipple';
import {
  computeCardTilt,
  DEFAULT_CARD_MAX_TILT_DEG,
  DEFAULT_TILE_MAX_TILT_DEG,
} from './utils/cardTilt';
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

  const [glowIntensity, setGlowIntensity] = useState<number>(readStoredGlowIntensity);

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

  useEffect(() => {
    const clamped = clampGlowIntensity(glowIntensity);
    document.documentElement.style.setProperty(
      '--rr-glow-intensity',
      String(glowIntensityToMultiplier(clamped))
    );
    try {
      localStorage.setItem(GLOW_STORAGE_KEY, String(clamped));
    } catch {
      // Ignore storage quota errors
    }
  }, [glowIntensity]);

  // Delegated GPU-light mouse-tracking neon radial glow + subtle 3D perspective tilt for smoked glass cards
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let lastEvent: PointerEvent | null = null;
    let activeCard: HTMLElement | null = null;

    const resetCardTilt = (card: HTMLElement | null) => {
      if (!card) return;
      card.style.setProperty('--rr-rx', '0deg');
      card.style.setProperty('--rr-ry', '0deg');
    };

    const flush = () => {
      rafId = 0;
      const ev = lastEvent;
      if (!ev || !(ev.target instanceof Element)) {
        resetCardTilt(activeCard);
        activeCard = null;
        return;
      }
      const card = ev.target.closest<HTMLElement>('.rr-glass-card, .rr-glass-tile');
      if (card !== activeCard) {
        resetCardTilt(activeCard);
        activeCard = card;
      }
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, ev.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, ev.clientY - rect.top));
      card.style.setProperty('--rr-mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--rr-my', `${y.toFixed(1)}px`);

      if (!reducedMq?.matches) {
        const maxTilt = card.classList.contains('rr-glass-tile')
          ? DEFAULT_TILE_MAX_TILT_DEG
          : DEFAULT_CARD_MAX_TILT_DEG;
        const { rotateX, rotateY } = computeCardTilt(rect.width, rect.height, x, y, maxTilt);
        card.style.setProperty('--rr-rx', `${rotateX}deg`);
        card.style.setProperty('--rr-ry', `${rotateY}deg`);
      }
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (ev.pointerType === 'touch') return;
      lastEvent = ev;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const onPointerLeaveWindow = () => {
      resetCardTilt(activeCard);
      activeCard = null;
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeaveWindow, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeaveWindow);
      resetCardTilt(activeCard);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Single lightweight delegated liquid water-ripple tap listener across buttons, chips & dock tabs
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMq = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const onPointerDown = (ev: PointerEvent) => {
      if (reducedMq?.matches) return;
      if (!(ev.target instanceof Element)) return;
      const target = ev.target.closest<HTMLElement>(
        'button, a[data-testid="whatsapp-share-btn"], [data-rr-ripple="true"], .rr-dock-tab, [data-testid^="settings-social-"], [data-testid^="hub-social-"]'
      );
      if (!target) return;
      if (target instanceof HTMLButtonElement && target.disabled) return;
      if (target.getAttribute('role') === 'switch') return;

      const computedPos = window.getComputedStyle(target).position;
      if (computedPos === 'static') {
        target.style.position = 'relative';
      }
      target.style.overflow = 'hidden';

      const rect = target.getBoundingClientRect();
      const geom = computeRippleGeometry(rect, ev.clientX, ev.clientY);

      const wave = document.createElement('span');
      wave.className = 'rr-liquid-ripple';
      wave.setAttribute('aria-hidden', 'true');
      wave.style.left = `${geom.x}px`;
      wave.style.top = `${geom.y}px`;
      wave.style.width = `${geom.size}px`;
      wave.style.height = `${geom.size}px`;
      target.appendChild(wave);

      const cleanup = () => {
        wave.remove();
      };
      wave.addEventListener('animationend', cleanup, { once: true });
      window.setTimeout(cleanup, 580);
    };

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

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
    badgeCount?: number;
  }> = [
    { id: 'fonts', label: { en: 'Fonts', hi: 'फ़ॉन्ट्स' } },
    { id: 'nicknames', label: { en: 'Nicknames', hi: 'निकनेम' } },
    {
      id: 'tools',
      label: { en: 'Tools', hi: 'सेव्ड व टूल्स' },
      badgeCount: favorites.length > 0 ? favorites.length : undefined,
    },
    { id: 'suite', label: { en: 'Settings', hi: 'सेटिंग्स' } },
  ];

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{ paddingBottom: 'calc(108px + env(safe-area-inset-bottom, 0px))' }}
    >
      {/* Opening Pure AMOLED Black Splash Screen (~1.2s auto-dismiss, zero skip prompt) */}
      <SplashScreen />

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
              favoritesCount={favorites.length}
              onClearFavorites={() => {
                triggerFeedback();
                setFavorites([]);
                showToast(
                  lang === 'en'
                    ? 'Saved favorites cleared from this device'
                    : 'सेव्ड पसंदीदा इस डिवाइस से साफ हो गए'
                );
              }}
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
              glowIntensity={glowIntensity}
              onChangeGlowIntensity={(nextVal) => setGlowIntensity(clampGlowIntensity(nextVal))}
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

      {/* Floating Pure AMOLED Black Smoked-Glass Pill Dock with 3D Icons */}
      <div className="rr-dock-wrap pointer-events-none fixed left-0 right-0 z-40 px-3">
        <nav
          aria-label={lang === 'en' ? 'Primary navigation' : 'मुख्य नेविगेशन'}
          data-testid="floating-dock-nav"
          className="rr-dock-shell pointer-events-auto mx-auto grid max-w-[420px] grid-cols-4 items-center gap-1 rounded-[24px] p-1.5 sm:max-w-[460px]"
        >
          {navItems.map((item) => {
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
                className={`rr-dock-tab rr-no-glass flex h-[56px] flex-col items-center justify-center gap-1 rounded-[18px] px-1 ${
                  active
                    ? 'rr-dock-tab-active'
                    : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <NavDockIcon kind={item.id} active={active} />
                  {item.badgeCount !== undefined && (
                    <span
                      data-testid="tools-saved-count"
                      className="tabular-nums absolute -right-2.5 -top-1.5 inline-flex h-[16px] min-w-[16px] items-center justify-center rounded-full border border-emerald-400/60 bg-black/90 px-1 text-[9.5px] font-extrabold text-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.45)]"
                    >
                      {item.badgeCount}
                    </span>
                  )}
                </div>
                <span
                  className={`truncate text-[10.5px] font-extrabold leading-none whitespace-nowrap ${
                    active ? 'rr-social-gradient-text' : ''
                  }`}
                >
                  {item.label[lang]}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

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

      {/* PWA Install Live Banner */}
      <PWAInstallBanner
        lang={lang}
        onFeedback={triggerFeedback}
        onNotify={showToast}
      />
    </div>
  );
}
