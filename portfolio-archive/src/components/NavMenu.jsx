import { Fragment } from 'react';
import { UI_TEXT } from '../data/translations';

export default function NavMenu({ language, activeSection, onSelect }) {
  const ui = UI_TEXT[language];
  const navItems = ui.nav.items;

  return (
    <nav
      aria-label={ui.nav.ariaLabel}
      className="nav-menu glitch-enter delay-4 w-full max-w-[640px] flex items-center justify-center"
    >
      <div className="hidden sm:block h-[1px] bg-[#0824E6] flex-1 max-w-[70px]" />

      {navItems.map((item, index) => (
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
