import { Fragment } from 'react';

const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT ME', title: '[ 01 // ABOUT ME ]' },
  { id: 'portfolio', label: 'PORTFOLIO', title: '[ 02 // PORTFOLIO ]' },
  { id: 'contact', label: 'CONTACT ME', title: '[ 03 // CONTACT ME ]' },
];

export default function NavMenu({ activeSection, onSelect }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="nav-menu glitch-enter delay-4 w-full max-w-[640px] flex items-center justify-center"
    >
      <div className="hidden sm:block h-[1px] bg-[#0824E6] flex-1 max-w-[70px]" />

      {NAV_ITEMS.map((item, index) => (
        <Fragment key={item.id}>
          {index > 0 && (
            <span className="text-[#0824E6] font-light select-none">|</span>
          )}
          <button
            type="button"
            className={`nav-item${activeSection?.id === item.id ? ' active-nav' : ''}`}
            onClick={() => onSelect(item)}
          >
            {item.label}
          </button>
        </Fragment>
      ))}

      <div className="hidden sm:block h-[1px] bg-[#0824E6] flex-1 max-w-[70px]" />
    </nav>
  );
}
