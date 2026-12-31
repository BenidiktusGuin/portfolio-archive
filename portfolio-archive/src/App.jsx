import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import RetroTV from './components/RetroTV';
import Clouds from './components/Clouds';
import NavMenu from './components/NavMenu';
import BarcodeSocials from './components/BarcodeSocials';
import Footer from './components/Footer';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  UI_TEXT,
} from './data/translations';

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && Object.hasOwn(UI_TEXT, saved)) return saved;
  } catch {
    // Ignore storage access errors and fall back to the default language.
  }
  return DEFAULT_LANGUAGE;
}

export default function App() {
  const [activeSection, setActiveSection] = useState(null);
  const [powered, setPowered] = useState(true);
  const [burst, setBurst] = useState(0);
  const [language, setLanguage] = useState(getInitialLanguage);
  const frameRef = useRef(null);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors; the toggle still works for this session.
    }
  }, [language]);

  const handleToggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'id' : 'en'));
  }, []);

  const triggerBurst = useCallback(() => {
    setBurst((n) => n + 1);
  }, []);

  const handleSelectSection = useCallback(
    (item) => {
      triggerBurst();
      setActiveSection(item);
    },
    [triggerBurst],
  );

  const handleReturnToTv = useCallback(() => {
    triggerBurst();
    setActiveSection(null);
  }, [triggerBurst]);

  const handleTogglePower = useCallback(() => {
    if (!powered) triggerBurst();
    setPowered((prev) => !prev);
  }, [powered, triggerBurst]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    const frame = frameRef.current;
    if (frame) {
      frame
        .querySelectorAll(
          '.glitch-enter, .tv-fade-enter, .cloud-rise-left, .cloud-rise-right',
        )
        .forEach((el) => {
          el.style.animation = 'none';
          void el.offsetWidth; // force reflow
          el.style.animation = '';
        });
    }
    setActiveSection(null);
    triggerBurst();
  }, [triggerBurst]);

  const isAboutFocused = activeSection?.id === 'about';
  const isPortfolioFocused = activeSection?.id === 'portfolio';
  const isContactFocused = activeSection?.id === 'contact';
  const isFocusMode =
    isAboutFocused || isPortfolioFocused || isContactFocused;

  useEffect(() => {
    if (!isFocusMode) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleReturnToTv();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFocusMode, handleReturnToTv]);

  return (
    <div
      className={`archive-frame${isFocusMode ? ' focus-mode' : ''}`}
      id="archiveFrame"
      ref={frameRef}
    >
      <Clouds />

      <Header
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onReplayIntro={handleReplayIntro}
        onToggleFullscreen={handleToggleFullscreen}
        onTogglePower={handleTogglePower}
      />

      <main className="archive-main">
        <RetroTV
          language={language}
          activeSection={activeSection}
          isAboutFocused={isAboutFocused}
          isPortfolioFocused={isPortfolioFocused}
          isContactFocused={isContactFocused}
          powered={powered}
          burst={burst}
          onReturnToTv={handleReturnToTv}
          onChannelChange={triggerBurst}
          onTogglePower={handleTogglePower}
        />
        <div className="home-fade-slot w-full flex justify-center">
          <NavMenu
            language={language}
            activeSection={activeSection}
            onSelect={handleSelectSection}
          />
        </div>
        <div className="home-fade-slot flex justify-center">
          <BarcodeSocials language={language} />
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
}
