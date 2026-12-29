import { useEffect } from 'react';

/**
 * نمایش تدریجی بخش‌های صفحه هنگام ورود به دید کاربر.
 * فقط روی عناصری با ویژگی `data-reveal` اثر می‌گذارد و در صورت نبود
 * IntersectionObserver یا فعال بودن کاهش حرکت، همه را بی‌درنگ نمایش می‌دهد.
 */
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));

    if (elements.length === 0) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.06 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}
