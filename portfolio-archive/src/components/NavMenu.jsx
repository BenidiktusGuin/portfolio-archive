const ITEMS = [
  { id: 'about', code: '01', label: 'ABOUT ME' },
  { id: 'portfolio', code: '02', label: 'PORTFOLIO' },
  { id: 'contact', code: '03', label: 'CONTACT ME' },
];

export default function NavMenu({ activePage, onSelect }) {
  return (
    <nav
      aria-label="Menu utama"
      className="mt-6 flex w-full max-w-md flex-col gap-2 sm:flex-row"
    >
      {ITEMS.map((item) => {
        const active = activePage === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`group flex flex-1 cursor-pointer items-center justify-between gap-2 border-2 px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-200 sm:flex-col sm:items-start sm:gap-1 sm:py-3 ${
              active
                ? 'border-[#0b2478] bg-[#0b2478] text-[#f1f1f1]'
                : 'border-[#1d4ed8] bg-[#f1f1f1]/85 text-[#0b2478] hover:-translate-y-0.5 hover:bg-[#1d4ed8] hover:text-white hover:shadow-[0_6px_0_-1px_#0b2478]'
            }`}
          >
            <span className="text-[9px] opacity-70">[{item.code}]</span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
