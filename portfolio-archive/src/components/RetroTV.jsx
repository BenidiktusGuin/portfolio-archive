export default function RetroTV({ subtitle = '000 // PERSONAL ARCHIVE' }) {
  return (
    <div className="animate-glitch-enter relative mb-2 flex flex-col items-center">
      {/* Antenna */}
      <div aria-hidden="true" className="relative h-16 w-52">
        <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#0b2478]" />
        <span className="absolute bottom-0 left-1/2 h-1 w-24 origin-left -rotate-[140deg] rounded-full bg-[#0b2478]" />
        <span className="absolute bottom-0 left-1/2 h-1 w-24 origin-left -rotate-[40deg] rounded-full bg-[#0b2478]" />
        <span className="absolute bottom-[62px] right-[1px] h-2 w-2 rounded-full bg-[#1d4ed8]" />
        <span className="absolute bottom-[62px] left-[1px] h-2 w-2 rounded-full bg-[#1d4ed8]" />
      </div>

      {/* TV casing */}
      <div className="relative w-[310px] rounded-[2rem] border-4 border-[#0b2478] bg-gradient-to-b from-[#f8fafc] via-[#dbe3f4] to-[#b9c6e6] p-3 shadow-[0_16px_0_-4px_#0b2478,0_32px_45px_rgba(11,36,120,0.35)] sm:w-[420px] sm:p-4">
        {/* Screen */}
        <div className="relative overflow-hidden rounded-[1.35rem] border-4 border-[#0b2478] bg-[#050b1f] shadow-[inset_0_0_35px_rgba(0,0,0,0.85)]">
          {/* CRT scanlines */}
          <div className="pointer-events-none absolute inset-0 z-20 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_3px)]" />
          {/* Vignette */}
          <div className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]" />
          {/* Moving scan beam */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 animate-scan bg-gradient-to-b from-transparent via-sky-300/15 to-transparent" />

          <div className="relative z-10 flex aspect-[4/3] flex-col items-center justify-center px-4 text-center">
            <div className="animate-flicker flex flex-col items-center">
              <p className="text-[9px] tracking-[0.35em] text-sky-400/80 sm:text-[10px]">
                EST. 2026 // SIGNAL OK
              </p>
              <h1 className="mt-2 text-4xl font-black tracking-[0.16em] text-sky-200 [text-shadow:0_0_14px_rgba(125,211,252,0.9),3px_0_0_rgba(29,78,216,0.75),-3px_0_0_rgba(239,68,68,0.45)] sm:text-5xl">
                ARCHIVE
              </h1>
              <div className="mt-3 h-px w-3/4 bg-sky-400/50" />
              <p className="mt-3 text-[9px] tracking-[0.28em] text-sky-300/90 sm:text-[11px]">
                {subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Control panel */}
        <div className="mt-3 flex items-center justify-between px-2 pb-1">
          <span className="text-[10px] font-bold tracking-[0.3em] text-[#0b2478]">
            ARCHIVE-005
          </span>
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#0b2478] bg-[#1d4ed8] shadow-inner" />
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#0b2478] bg-[#93c5fd] shadow-inner" />
            <span
              aria-hidden="true"
              className="ml-1 h-2 w-2 animate-blink rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]"
            />
          </div>
        </div>
      </div>

      {/* Feet */}
      <div aria-hidden="true" className="flex w-[240px] justify-between sm:w-[330px]">
        <span className="h-3 w-10 -skew-x-12 rounded-b-md bg-[#0b2478]" />
        <span className="h-3 w-10 skew-x-12 rounded-b-md bg-[#0b2478]" />
      </div>
    </div>
  );
}
