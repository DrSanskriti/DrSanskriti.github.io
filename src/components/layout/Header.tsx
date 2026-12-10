import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { listedPages } from '../../content/navigation';
import { profile } from '../../content/profile';
import { cx } from '../../lib/cx';
import { ButtonLink, Container, Icon } from '../ui';
import styles from './Header.module.css';

const desktopPages = listedPages.filter((page) => page.path !== '/' && page.path !== '/contact');

const pad = (n: number) => String(n).padStart(2, '0');

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className={cx(styles.header, (scrolled || open) && styles.scrolled)}>
      <Container className={styles.bar}>
        <Link to="/" className={styles.brand} aria-label={`${profile.name} — home`}>
          <span className={styles.brandMark}>{profile.brand}</span>
          <span className={styles.brandSub}>BAMS · Portfolio</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul>
            {desktopPages.map((page) => (
              <li key={page.path}>
                <NavLink
                  to={page.path}
                  className={({ isActive }) => cx(styles.navLink, isActive && styles.active)}
                >
                  {page.shortLabel}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ButtonLink to="/contact" size="sm" className={styles.cta}>
            Contact me
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className={styles.menuToggle}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => {
              setOpen((value) => !value);
            }}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </Container>

      <div
        id={menuId}
        ref={panelRef}
        className={cx(styles.panel, open && styles.panelOpen)}
        hidden={!open}
      >
        <Container>
          <nav aria-label="Full site menu">
            <ol className={styles.menuList}>
              {listedPages.map((page, index) => (
                <li key={page.path}>
                  <NavLink
                    to={page.path}
                    end
                    className={({ isActive }) => cx(styles.menuLink, isActive && styles.active)}
                  >
                    <span className={styles.menuNumber}>{pad(index + 1)}</span>
                    <span>{page.label}</span>
                  </NavLink>
                </li>
              ))}
            </ol>
          </nav>
        </Container>
      </div>
    </header>
  );
}
