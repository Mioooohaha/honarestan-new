import { useCallback, useMemo, useState } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { brandLinkLabel, navItems } from '../data/school';
import Icon from './Icon';
import Logo from './Logo';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = useMemo(() => [...navItems.map((item) => item.id), 'admission'], []);
  const activeId = useActiveSection(sectionIds);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header className="site-header">
        <div className="container header__inner">
          <a
            href="#home"
            className="header__brand brand-link"
            aria-label={brandLinkLabel}
          >
            <Logo />
          </a>

          <nav className="main-nav" aria-label="ناوبری اصلی">
            <ul className="main-nav__list">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`main-nav__link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header__actions">
            <a
              href="#admission"
              className={`btn btn--primary btn--sm header__cta ${
                activeId === 'admission' ? 'is-active' : ''
              }`.trim()}
              aria-current={activeId === 'admission' ? 'location' : undefined}
            >
              <span>پذیرش و ثبت‌نام</span>
              <Icon name="arrowLeft" size={17} className="btn__icon" />
            </a>
            <button
              type="button"
              className="nav-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="باز کردن منوی ناوبری"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <Icon name="menu" size={24} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} activeId={activeId} />
    </>
  );
}
