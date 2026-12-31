export default function Footer() {
  return (
    <footer className="relative z-20 flex flex-col items-center justify-between gap-1 border-t border-[#1d4ed8]/25 bg-[#f1f1f1]/80 px-4 py-3 text-[9px] uppercase tracking-[0.22em] text-[#1d4ed8]/80 backdrop-blur-sm sm:flex-row sm:px-8">
      <p>© {new Date().getFullYear()} Personal Archive // All rights reserved</p>
      <p className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-emerald-500"
        />
        System Online — v.005
      </p>
    </footer>
  );
}
