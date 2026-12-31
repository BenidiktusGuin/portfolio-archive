import { useEffect, useState } from 'react';

function formatTime(date) {
  return new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

function formatDate(date) {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

export default function Header({ onLogoClick }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="relative z-20 flex items-center justify-between gap-4 border-b border-[#1d4ed8]/25 bg-[#f1f1f1]/80 px-4 py-3 backdrop-blur-sm sm:px-8">
      <button
        type="button"
        onClick={onLogoClick}
        aria-label="Kembali ke halaman utama"
        className="group flex cursor-pointer items-center gap-2 text-left"
      >
        <span className="grid h-8 w-8 place-items-center border-2 border-[#0b2478] bg-[#1d4ed8] text-xs font-black text-white transition-transform duration-200 group-hover:rotate-6">
          A
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-black tracking-[0.25em] text-[#0b2478]">
            ARCHIVE<span className="text-[#1d4ed8]">//005</span>
          </span>
          <span className="block text-[9px] tracking-[0.2em] text-[#1d4ed8]/70">
            PERSONAL PORTFOLIO
          </span>
        </span>
      </button>

      <div className="flex items-center gap-2 text-right">
        <div>
          <p className="text-sm font-bold tracking-[0.15em] text-[#0b2478] tabular-nums">
            {formatTime(now)}{' '}
            <span className="text-[9px] font-normal tracking-[0.2em] text-[#1d4ed8]/70">
              WIB
            </span>
          </p>
          <p className="text-[9px] uppercase tracking-[0.2em] text-[#1d4ed8]/70">
            {formatDate(now)}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="h-2 w-2 animate-blink rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]"
        />
      </div>
    </header>
  );
}
