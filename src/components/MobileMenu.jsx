import { useEffect, useRef } from 'react';
import { brandLinkLabel, navItems, school } from '../data/school';
import { toPersianDigits } from '../lib/format';
import Icon from './Icon';
import Logo from './Logo';

/**
 * کشوی ناوبری موبایل با مدیریت فوکوس، بستن با Escape و قفل اسکرول.
 * @param {{ open: boolean, onClose: () => void, activeId: string }} props
 */
export default function MobileMenu({ open, onClose, activeId }) {
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // preventScroll ضروری است؛ وگرنه فوکوس روی دکمه‌های هدر چسبان باعث پرش صفحه می‌شود.
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusableElements = Array.from(
        panelRef.current.querySelectorAll('a[href], button:not([disabled])'),
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1020) onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div id="mobile-navigation" className="mobile-menu">
      <div className="mobile-menu__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="mobile-menu__panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="منوی ناوبری"
      >
        <div className="mobile-menu__head">
          <a href="#home" className="brand-link" onClick={onClose} aria-label={brandLinkLabel}>
            <Logo />
          </a>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="بستن منو"
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="ناوبری موبایل">
          <ul className="mobile-menu__list">
            {navItems.map((item, index) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`mobile-menu__link ${isActive ? 'is-active' : ''}`}
                    onClick={onClose}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    <span className="mobile-menu__num" aria-hidden="true">
                      {toPersianDigits(`0${index + 1}`)}
                    </span>
                    <span className="mobile-menu__label">{item.label}</span>
                    <Icon name="arrowLeft" size={18} className="mobile-menu__arrow" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mobile-menu__footer">
          <a href="#admission" className="btn btn--primary mobile-menu__cta" onClick={onClose}>
            <span>اطلاعات پذیرش و ثبت‌نام</span>
            <Icon name="arrowLeft" size={18} className="btn__icon" />
          </a>
          <p className="mobile-menu__location">
            <Icon name="mapPin" size={18} />
            <span>{school.region}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
