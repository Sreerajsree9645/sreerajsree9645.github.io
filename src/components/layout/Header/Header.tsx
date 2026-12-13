import { useRef, useState, type FocusEvent } from 'react';
import { LuArrowRight, LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu';
import { useScrollStop } from '../../../hooks/useScrollStop';
import type { NavItem } from '../../../types/portfolio';
import { cn } from '../../../utils/cn';
import styles from './Header.module.css';

interface HeaderProps {
  name: string;
  initials: string;
  navItems: NavItem[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ name, initials, navItems, theme, onToggleTheme }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const isScrolling = useScrollStop(320, isMenuOpen || isFocused);
  const isHidden = isScrolling && !isMenuOpen && !isFocused;

  const primaryLinks = navItems.filter((item) => item.id !== 'contact');
  const contactItem = navItems.find((item) => item.id === 'contact');

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!headerRef.current?.contains(nextTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <header
      ref={headerRef}
      className={cn(styles.headerOuter, isHidden && styles.headerHidden)}
      onFocus={() => {
        setIsFocused(true);
      }}
      onBlur={handleBlur}
    >
      <div className={styles.glassBar}>
        <div className={styles.inner}>
          <a href="#top" className={styles.brand} tabIndex={isHidden ? -1 : 0}>
            <span className={styles.brandMark} aria-hidden="true">
              {initials}
            </span>
            <span>{name}</span>
          </a>

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul className={styles.navList}>
              {primaryLinks.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className={styles.navLink} tabIndex={isHidden ? -1 : 0}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.controls}>
            {contactItem ? (
              <a href={contactItem.href} className={styles.contactCta} tabIndex={isHidden ? -1 : 0}>
                <span>{contactItem.label}</span>
                <LuArrowRight aria-hidden={true} />
              </a>
            ) : null}

            <button
              type="button"
              className={styles.iconButton}
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              tabIndex={isHidden ? -1 : 0}
            >
              <LuSun className={cn(styles.themeIcon, styles.sunIcon)} aria-hidden={true} />
              <LuMoon className={cn(styles.themeIcon, styles.moonIcon)} aria-hidden={true} />
            </button>

            <button
              type="button"
              className={cn(styles.iconButton, styles.menuToggle)}
              onClick={() => {
                setIsMenuOpen((prev) => !prev);
              }}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              tabIndex={isHidden ? -1 : 0}
            >
              {isMenuOpen ? (
                <LuX className={styles.themeIcon} aria-hidden={true} />
              ) : (
                <LuMenu className={styles.themeIcon} aria-hidden={true} />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <nav id="mobile-navigation" className={styles.mobileNav} aria-label="Mobile">
          <ul className={styles.mobileNavList}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={item.href} className={styles.mobileNavLink} onClick={handleNavClick}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
