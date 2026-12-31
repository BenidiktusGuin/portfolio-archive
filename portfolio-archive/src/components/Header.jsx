import { useEffect, useState } from 'react';

function getWibClock() {
  const now = new Date();

  try {
    const timeStr = now.toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const month = now
      .toLocaleString('en-US', { timeZone: 'Asia/Jakarta', month: 'short' })
      .toUpperCase();
    const day = now.toLocaleString('en-US', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
    });
    const year = now.toLocaleString('en-US', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
    });

    return { time: timeStr, date: `${month} ${day}, ${year}` };
  } catch {
    return {
      time: now.toTimeString().slice(0, 8),
      date: now.toDateString().slice(4).toUpperCase(),
    };
  }
}

export default function Header({
  onReplayIntro,
  onStaticBurst,
  onToggleFullscreen,
  onTogglePower,
}) {
  const [clock, setClock] = useState(getWibClock);

  useEffect(() => {
    const id = setInterval(() => setClock(getWibClock()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="relative z-20 w-full">
      <div className="header-row flex items-center justify-between px-4 sm:px-6 md:px-8 gap-3">
        {/* Left: Custom Blue Orbital Logo + Title (click logo to replay intro) */}
        <div className="header-left flex items-center gap-3 sm:gap-5 min-w-0 flex-1">
          <button
            type="button"
            id="replayIntroBtn"
            title="Replay intro animation"
            onClick={onReplayIntro}
            className="flex-shrink-0 cursor-pointer bg-transparent border-0 p-0 focus:outline-none transition-transform hover:scale-110"
            aria-label="Replay intro animation"
          >
            <svg
              width="46"
              height="30"
              viewBox="0 0 64 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="header-logo"
            >
              {/* Stylized orbital swoosh ring */}
              <path
                d="M12 28C4 22 10 13 24 10C38 7 54 11 56 17C58 23 47 30 31 32C22 33 15 31 12 28Z"
                stroke="#0824E6"
                strokeWidth="3.2"
                fill="none"
              />
              <path
                d="M42 4L22 38"
                stroke="#0824E6"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <circle cx="32" cy="21" r="4.5" fill="#0824E6" />
            </svg>
          </button>

          <span className="header-title glitch-enter delay-1 text-xs sm:text-sm md:text-[15px] tracking-[0.09em] font-bold whitespace-nowrap">
            PERSONAL ARCHIVE
          </span>

          {/* Connecting blue rule line between title and clock */}
          <div className="hidden sm:block flex-1 h-[1.5px] bg-[#0824E6] max-w-[520px] ml-2" />
        </div>

        {/* Right: Live Real-Time Clock + Retro Window Buttons */}
        <div className="header-right flex items-center gap-3 sm:gap-5 flex-shrink-0">
          <div className="header-clock glitch-enter delay-2 text-right leading-tight text-[11px] sm:text-xs md:text-[13px] tracking-[0.06em] font-bold">
            <div id="clockTime" className="tabular-nums">
              {clock.time}
            </div>
            <div id="clockDate" className="header-clock-date tabular-nums">
              {clock.date}
            </div>
          </div>

          {/* Retro Window Controls */}
          <div className="header-win-group flex items-center gap-1.5" aria-label="Window controls">
            <button
              type="button"
              id="btnMin"
              className="win-btn"
              title="Static burst"
              onClick={onStaticBurst}
            >
              <svg width="10" height="2" viewBox="0 0 10 2" fill="currentColor">
                <rect width="10" height="2" />
              </svg>
            </button>
            <button
              type="button"
              id="btnMax"
              className="win-btn"
              title="Toggle fullscreen"
              onClick={onToggleFullscreen}
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <rect x="1" y="1" width="8" height="8" />
              </svg>
            </button>
            <button
              type="button"
              id="btnClose"
              className="win-btn"
              title="Toggle CRT power"
              onClick={onTogglePower}
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="square"
              >
                <line x1="1.5" y1="1.5" x2="8.5" y2="8.5" />
                <line x1="8.5" y1="1.5" x2="1.5" y2="8.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Full-width horizontal blue divider */}
      <div className="px-4 sm:px-6 md:px-8">
        <div className="blue-rule" />
      </div>

      {/* Sub-header label */}
      <div className="header-sub px-4 sm:px-6 md:px-8">
        <p className="glitch-enter delay-3 text-[11px] sm:text-xs tracking-[0.08em] font-bold">
          PONTIANAK, ID &bull; EST. 2026
        </p>
      </div>
    </header>
  );
}
