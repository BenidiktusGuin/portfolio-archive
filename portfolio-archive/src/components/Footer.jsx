import { UI_TEXT } from '../data/translations';

export default function Footer({ language }) {
  const ui = UI_TEXT[language];

  return (
    <footer className="relative z-20 w-full mt-auto">
      {/* Bottom corner accents immediately above footer rule */}
      <div className="footer-accents flex items-end justify-between px-3 sm:px-5">
        {/* Bottom-left staircase checkered blue pixel graphic */}
        <svg
          width="56"
          height="44"
          viewBox="0 0 56 44"
          fill="#0824E6"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="9" height="9" />
          <rect x="18" y="0" width="9" height="9" />
          <rect x="9" y="9" width="9" height="9" />
          <rect x="0" y="18" width="9" height="9" />
          <rect x="18" y="18" width="9" height="9" />
          <rect x="27" y="9" width="9" height="9" />
          <rect x="27" y="27" width="9" height="9" />
          <rect x="36" y="18" width="9" height="9" />
          <rect x="45" y="27" width="9" height="9" />
          <rect x="9" y="27" width="9" height="9" />
          <rect x="0" y="36" width="9" height="8" />
          <rect x="18" y="36" width="9" height="8" />
          <rect x="36" y="36" width="9" height="8" />
        </svg>

        {/* Bottom-right sharp 4-point blue star/sparkle */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="-mb-5 z-30"
          aria-hidden="true"
        >
          <path
            d="M20 2C20 13 24 19 38 20C24 21 20 27 20 38C20 27 16 21 2 20C16 19 20 13 20 2Z"
            fill="#9CA9E8"
            stroke="#0824E6"
            strokeWidth="1.6"
          />
        </svg>
      </div>

      {/* Full-width horizontal footer divider */}
      <div className="blue-rule" />

      {/* Footer terminal line */}
      <div className="footer-terminal px-4 sm:px-6 md:px-8">
        <p className="footer-terminal-text glitch-enter delay-5 text-[11px] sm:text-xs md:text-[13px] tracking-[0.04em]">
          {ui.footer.tagline}
          <span className="blink-cursor">_</span>
        </p>
      </div>
    </footer>
  );
}
