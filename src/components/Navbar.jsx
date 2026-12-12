import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import useActiveSection from '../hooks/useActiveSection';
import { navLinks, profile } from '../data/profile';

const sectionIds = navLinks.map((l) => l.id);

const Navbar = ({ theme, onToggleTheme }) => {
  const [open, setOpen] = useState(false); // mobile menu open/closed
  const active = useActiveSection(sectionIds);
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-20 bg-black text-white dark:bg-white dark:text-black">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-2 sm:px-6">
        <a href="#home" onClick={closeMenu} className="text-lg font-extrabold">{profile.name}</a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((o) => !o)}
          className="min-h-11 cursor-pointer rounded border-2 border-current px-4 font-semibold md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav
          id="main-menu"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} w-full md:block md:w-auto`}
        >
          <ul className="flex flex-col pb-3 md:flex-row md:items-center md:gap-6 md:pb-0">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={closeMenu}
                  aria-current={active === id ? 'true' : undefined}
                  className={`block min-h-11 border-b-2 py-2.5 font-semibold md:min-h-0 md:border-b-4 md:py-1 ${
                    active === id ? 'border-accent-soft dark:border-accent' : 'border-transparent hover:border-accent-soft dark:hover:border-accent'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-3 md:pt-0">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} className="w-full md:w-auto" />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
