import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import RetroTV from './components/RetroTV';
import Clouds from './components/Clouds';
import NavMenu from './components/NavMenu';
import BarcodeSocials from './components/BarcodeSocials';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState(null);
  const [powered, setPowered] = useState(true);
  const [burst, setBurst] = useState(0);
  const frameRef = useRef(null);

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
        onReplayIntro={handleReplayIntro}
        onToggleFullscreen={handleToggleFullscreen}
        onTogglePower={handleTogglePower}
      />

      <main className="archive-main">
        <RetroTV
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
          <NavMenu activeSection={activeSection} onSelect={handleSelectSection} />
        </div>
        <div className="home-fade-slot flex justify-center">
          <BarcodeSocials />
        </div>
      </main>

      <Footer />
    </div>
  );
}
