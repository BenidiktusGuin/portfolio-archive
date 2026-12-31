import CrtCanvas from './CrtCanvas';

export default function RetroTV({
  activeSection,
  powered,
  burst,
  onReturnToTv,
  onTogglePower,
}) {
  return (
    <div className="crt-wrapper tv-fade-enter" id="crtWrapper">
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
                  <span>005 // PERSONAL ARCHIVE</span>
                </div>
              </div>

              {/* Minimal Placeholder View (shown when About / Portfolio / Contact clicked) */}
              <div
                key={activeSection?.id ?? 'home'}
                id="crtPlaceholderView"
                className={`crt-placeholder-view${activeSection ? ' active' : ''}`}
              >
                <div id="placeholderTitle" className="crt-placeholder-title">
                  {activeSection?.title ?? ''}
                </div>
                <p className="crt-placeholder-text">
                  &gt; page under construction.
                  <span className="blink-cursor">_</span>
                </p>
                <button
                  type="button"
                  id="returnToTvBtn"
                  className="crt-return-btn"
                  onClick={onReturnToTv}
                >
                  [ &#8592; RETURN TO TV ]
                </button>
              </div>
            </div>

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
              title="Power knob"
              role="button"
              tabIndex={0}
              aria-label="Toggle CRT power"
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
