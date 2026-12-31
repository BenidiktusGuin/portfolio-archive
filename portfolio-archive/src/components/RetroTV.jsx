import { useLayoutEffect, useRef } from 'react';
import AboutView from './AboutView';
import ContactView from './ContactView';
import CrtCanvas from './CrtCanvas';
import PortfolioView from './PortfolioView';
import { UI_TEXT } from '../data/translations';

export default function RetroTV({
  language,
  activeSection,
  isAboutFocused = false,
  isPortfolioFocused = false,
  isContactFocused = false,
  powered,
  burst,
  onReturnToTv,
  onChannelChange,
  onTogglePower,
}) {
  const ui = UI_TEXT[language];
  const isFocusMode =
    isAboutFocused || isPortfolioFocused || isContactFocused;
  const wrapperRef = useRef(null);
  const prevFocusedRef = useRef(isFocusMode);
  const animTimerRef = useRef(0);

  useLayoutEffect(() => {
    const el = wrapperRef.current;
    const wasFocused = prevFocusedRef.current;
    prevFocusedRef.current = isFocusMode;

    if (!el || wasFocused === isFocusMode) return undefined;

    window.clearTimeout(animTimerRef.current);

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    )?.matches;

    el.style.transition = '';
    el.style.transform = '';
    el.style.transformOrigin = '';
    el.classList.remove('is-focus-animating');

    if (prefersReducedMotion) return undefined;

    const clearInline = () => {
      el.style.transition = '';
      el.style.transform = '';
      el.style.transformOrigin = '';
      el.classList.remove('is-focus-animating');
    };

    if (isFocusMode) {
      el.classList.remove('is-focused');
      const firstRect = el.getBoundingClientRect();
      el.classList.add('is-focused');
      const lastRect = el.getBoundingClientRect();

      if (lastRect.width > 0 && lastRect.height > 0) {
        const dx =
          firstRect.left +
          firstRect.width / 2 -
          (lastRect.left + lastRect.width / 2);
        const dy =
          firstRect.top +
          firstRect.height / 2 -
          (lastRect.top + lastRect.height / 2);
        const sx = firstRect.width / lastRect.width;
        const sy = firstRect.height / lastRect.height;

        el.style.transformOrigin = 'center center';
        el.style.transition = 'none';
        el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${sx}, ${sy})`;
        void el.offsetWidth;
        el.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = 'translate(-50%, -50%) scale(1, 1)';

        animTimerRef.current = window.setTimeout(clearInline, 480);
      }
    } else {
      el.classList.add('is-focused');
      const firstRect = el.getBoundingClientRect();
      el.classList.remove('is-focused');
      const lastRect = el.getBoundingClientRect();

      if (lastRect.width > 0 && lastRect.height > 0) {
        const dx =
          firstRect.left +
          firstRect.width / 2 -
          (lastRect.left + lastRect.width / 2);
        const dy =
          firstRect.top +
          firstRect.height / 2 -
          (lastRect.top + lastRect.height / 2);
        const sx = firstRect.width / lastRect.width;
        const sy = firstRect.height / lastRect.height;

        el.classList.add('is-focus-animating');
        el.style.transformOrigin = 'center center';
        el.style.transition = 'none';
        el.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
        void el.offsetWidth;
        el.style.transition = 'transform 0.44s cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = 'translate(0px, 0px) scale(1, 1)';

        animTimerRef.current = window.setTimeout(clearInline, 470);
      }
    }

    return () => {
      window.clearTimeout(animTimerRef.current);
    };
  }, [isFocusMode]);

  return (
    <div
      ref={wrapperRef}
      className={`crt-wrapper tv-fade-enter${isFocusMode ? ' is-focused' : ''}`}
      id="crtWrapper"
    >
      <div className="crt-casing">
        <div className="crt-bezel">
          <div
            className={`crt-screen${powered ? '' : ' powered-off'}`}
            id="crtScreen"
          >
            {/* Continuous VHS/CRT Glitch Canvas */}
            <CrtCanvas burst={burst} />

            {/* Screen Content Overlay */}
            <div className="crt-overlay-content">
              {/* Default Home View */}
              <div
                id="crtHomeView"
                className="flex flex-col items-center justify-center"
                style={{ display: activeSection ? 'none' : 'flex' }}
              >
                <h1 className="crt-name" data-text="BENIDIKTUS">
                  BENIDIKTUS
                </h1>
                <h1 className="crt-name" data-text="GUIN">
                  GUIN
                </h1>
                <div className="crt-subline">
                  <span className="text-white">&#9658;</span>
                  <span>{ui.home.subline}</span>
                </div>
              </div>

              {/* Minimal Placeholder View (shown when Contact clicked) */}
              <div
                key={activeSection?.id ?? 'home'}
                id="crtPlaceholderView"
                className={`crt-placeholder-view${activeSection && !isFocusMode ? ' active' : ''}`}
              >
                <div id="placeholderTitle" className="crt-placeholder-title">
                  {activeSection?.title ?? ''}
                </div>
                <p className="crt-placeholder-text">
                  {ui.home.placeholder}
                  <span className="blink-cursor">_</span>
                </p>
                <button
                  type="button"
                  id="returnToTvBtn"
                  className="crt-return-btn"
                  onClick={onReturnToTv}
                >
                  {ui.home.returnToTv}
                </button>
              </div>

              {/* About Me Focus Mode View */}
              {isAboutFocused && (
                <AboutView language={language} onBack={onReturnToTv} />
              )}

              {/* Portfolio Focus Mode View */}
              {isPortfolioFocused && (
                <PortfolioView
                  language={language}
                  onBack={onReturnToTv}
                  onChannelChange={onChannelChange}
                />
              )}

              {/* Contact Me Focus Mode View */}
              {isContactFocused && (
                <ContactView language={language} onBack={onReturnToTv} />
              )}
            </div>

            {/* Channel-change static flicker overlay */}
            {isFocusMode && (
              <div
                key={activeSection?.id}
                className="crt-channel-flash"
                aria-hidden="true"
              />
            )}

            {/* CRT Layers: Scanlines, Glare, Vignette */}
            <div className="crt-scanlines" />
            <div className="crt-glare" />
            <div className="crt-vignette" />
          </div>
        </div>

        {/* Lower Control Panel */}
        <div className="crt-panel">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline opacity-70">POWER</span>
            <div
              className="crt-power-knob cursor-pointer"
              id="tvPowerKnob"
              title={ui.header.power}
              role="button"
              tabIndex={0}
              aria-label={ui.header.power}
              onClick={onTogglePower}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onTogglePower();
                }
              }}
            />
            {/* Tiny white orbital logo */}
            <svg
              width="24"
              height="16"
              viewBox="0 0 64 42"
              fill="none"
              className="opacity-85 ml-1"
            >
              <path
                d="M12 28C4 22 10 13 24 10C38 7 54 11 56 17C58 23 47 30 31 32C22 33 15 31 12 28Z"
                stroke="#FFFFFF"
                strokeWidth="3.6"
                fill="none"
              />
              <path
                d="M42 4L22 38"
                stroke="#FFFFFF"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[6px] opacity-60">MODE</span>
              <div className="crt-mini-btn" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[6px] opacity-60">CH -</span>
              <div className="crt-mini-btn" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[6px] opacity-60">CH +</span>
              <div className="crt-mini-btn" />
            </div>
            <div className="crt-led ml-1" />
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[6px] opacity-60">MENU</span>
              <div className="crt-mini-btn" />
            </div>
          </div>
        </div>
      </div>

      {/* Ground Shadow */}
      <div className="crt-shadow" />
    </div>
  );
}
