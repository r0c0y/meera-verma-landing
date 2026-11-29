import { useEffect, useRef, useState } from 'react';
import { a11y, navigation, sectionIds } from '../content/site.js';
import cx from '../lib/cx.js';
import Container from './layout/Container.jsx';
import Button from './ui/Button.jsx';
import Logo from './ui/Logo.jsx';
import MenuIcon from './ui/MenuIcon.jsx';

const NAV_ID = 'primary-navigation';

/**
 * Site header: logo home link, primary navigation and the Contact pill.
 * From 1024px the nav sits inline; below that a menu button toggles it as a
 * panel (React state), closing on Escape or when a link is chosen.
 */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  // Escape closes the open menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="relative z-20 bg-white">
      <a
        href="#main"
        className="sr-only rounded-full bg-ink px-5 py-3 font-bold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30"
      >
        {a11y.skipLink}
      </a>

      <Container className="flex min-h-header items-center justify-between gap-6">
        <a
          href={`#${sectionIds.home}`}
          aria-label={a11y.homeLink}
          onClick={closeMenu}
          className="shrink-0 rounded-md"
        >
          <Logo />
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="grid h-[2.1875rem] w-[2.625rem] place-items-center rounded-[0.5625rem] bg-sage text-ink lg:hidden"
          aria-expanded={isOpen}
          aria-controls={NAV_ID}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="sr-only">{isOpen ? a11y.closeMenu : a11y.openMenu}</span>
          <MenuIcon isOpen={isOpen} />
        </button>

        <nav
          id={NAV_ID}
          aria-label={a11y.primaryNav}
          className={cx(
            isOpen ? 'block' : 'hidden',
            'absolute inset-x-0 top-full border-y border-line bg-white px-gutter pb-6 pt-2 shadow-md md:px-8',
            'lg:static lg:block lg:border-0 lg:p-0 lg:shadow-none',
          )}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-11">
            {navigation.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-12 items-center text-nav font-semibold text-link transition-colors duration-150 hover:text-ink lg:min-h-0 lg:py-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-3 lg:ml-4 lg:mt-0">
              <Button
                href={navigation.cta.href}
                size="sm"
                onClick={closeMenu}
                className="w-full lg:w-auto"
              >
                {navigation.cta.label}
              </Button>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
