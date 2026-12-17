import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { NAV_DESTINATIONS } from './config/navigation';
import {
  SECTION_INTROS,
  type SectionIntroConfig,
  type SectionIntroVisualId,
} from './config/sectionIntros';
import { SoundProvider, useSound } from './controllers/SoundController';
import { ThemeProvider } from './controllers/ThemeController';
import { BookReaderProvider } from './components/book/BookReaderProvider';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AmbientMotionField } from './components/AmbientMotionField';
import { CustomCursor } from './components/cursor/CustomCursor';
import { GlobalSidebar } from './components/GlobalSidebar';
import { MobileNavigationDrawer } from './components/MobileNavigationDrawer';
import { TopBar } from './components/TopBar';
import { CrackOpenIntro } from './components/CrackOpenIntro';
import { PageTransition } from './components/PageTransition';
import { ScrollProgressBar } from './components/ScrollProgressBar';

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  }))
);
const SectionIntroOverlay = lazy(() =>
  import('./components/SectionIntroOverlay').then((m) => ({
    default: m.SectionIntroOverlay,
  }))
);
const TeamLoginModal = lazy(() =>
  import('./components/TeamLoginModal').then((m) => ({
    default: m.TeamLoginModal,
  }))
);

const HomeLoungePage = lazy(() =>
  import('./pages/HomeLoungePage').then((m) => ({ default: m.HomeLoungePage }))
);
const DestinationPlaceholder = lazy(() =>
  import('./pages/DestinationPlaceholder').then((m) => ({
    default: m.DestinationPlaceholder,
  }))
);

const AppShell: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [teamName, setTeamName] = useState<string | null>(null);
  const [activeIntro, setActiveIntro] = useState<SectionIntroConfig | null>(null);
  const location = useLocation();
  const { playSound } = useSound();
  const isFirstRouteRef = useRef(true);
  const prevPathRef = useRef(location.pathname);
  const mainRef = useRef<HTMLElement | null>(null);

  const handleLoaderReady = useCallback(() => {
    playSound('loadComplete');
  }, [playSound]);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    if (isFirstRouteRef.current) {
      isFirstRouteRef.current = false;
      prevPathRef.current = location.pathname;
      return;
    }
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      const dest =
        NAV_DESTINATIONS.find((d) =>
          d.path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(d.path)
        ) ?? NAV_DESTINATIONS[0];
      const intro =
        SECTION_INTROS[dest.id as SectionIntroVisualId] ??
        SECTION_INTROS['home-lounge'];
      document.documentElement.dataset.sectionIntro = '1';
      setActiveIntro(intro);
    }
    playSound('pageChange');
  }, [location.pathname, playSound]);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => {
          const next = !prev;
          playSound(next ? 'modalOpen' : 'modalClose');
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playSound]);

  return (
    <div className="pastel-canvas-bg relative flex min-h-screen w-full flex-col overflow-x-hidden md:h-screen md:flex-row md:overflow-hidden">
      <CustomCursor />
      <AmbientMotionField />
      <CrackOpenIntro onReady={handleLoaderReady} />

      {/* Persistent Desktop/Tablet Sidebar */}
      <GlobalSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onOpenLogin={() => setLoginOpen(true)}
        teamName={teamName}
      />

      {/* Responsive Mobile Header & Drawer */}
      <MobileNavigationDrawer
        onOpenLogin={() => setLoginOpen(true)}
        teamName={teamName}
      />

      {/* Independent Page Content Viewport */}
      <div className="relative flex-1 overflow-hidden">
        <main
          ref={mainRef}
          className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden scroll-smooth"
        >
          <ScrollProgressBar containerRef={mainRef} />
          <TopBar
            onOpenLogin={() => setLoginOpen(true)}
            teamName={teamName}
          />

          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname} routeKey={location.pathname}>
              <Suspense
                fallback={
                  <div className="mx-auto max-w-6xl space-y-6 px-5 py-8 sm:px-8">
                    <div className="h-64 w-full animate-pulse rounded-3xl bg-white/70" />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      <div className="h-48 animate-pulse rounded-[26px] bg-white/70" />
                      <div className="h-48 animate-pulse rounded-[26px] bg-white/70" />
                      <div className="h-48 animate-pulse rounded-[26px] bg-white/70" />
                    </div>
                  </div>
                }
              >
                <Routes location={location}>
                  {NAV_DESTINATIONS.map((dest) => (
                    <Route
                      key={dest.id}
                      path={dest.path}
                      element={
                        dest.id === 'home-lounge' ? (
                          <HomeLoungePage />
                        ) : (
                          <DestinationPlaceholder destination={dest} />
                        )
                      }
                    />
                  ))}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </PageTransition>
          </AnimatePresence>
        </main>

        {activeIntro && (
          <Suspense fallback={null}>
            <SectionIntroOverlay
              key={activeIntro.sectionId}
              sectionId={activeIntro.sectionId}
              eyebrow={activeIntro.eyebrow}
              title={activeIntro.title}
              description={activeIntro.description}
              surfaceGradient={activeIntro.surfaceGradient}
              accentColor={activeIntro.accentColor}
              pillBg={activeIntro.pillBg}
              onComplete={() => {
                document.documentElement.dataset.sectionIntro = '0';
                setActiveIntro(null);
                window.dispatchEvent(new Event('interactup:section-revealed'));
              }}
            />
          </Suspense>
        )}
      </div>

      {searchOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onOpenLogin={() => setLoginOpen(true)}
          />
        </Suspense>
      )}

      {loginOpen && (
        <Suspense fallback={null}>
          <TeamLoginModal
            open={loginOpen}
            onClose={() => setLoginOpen(false)}
            onAuthenticated={(name) => setTeamName(name)}
          />
        </Suspense>
      )}
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SoundProvider>
          <ErrorBoundary>
            <BookReaderProvider>
              <BrowserRouter>
                <AppShell />
              </BrowserRouter>
            </BookReaderProvider>
          </ErrorBoundary>
        </SoundProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
