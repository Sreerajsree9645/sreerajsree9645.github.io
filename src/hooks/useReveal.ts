import { useEffect, type RefObject } from 'react';

export function useReveal(ref: RefObject<HTMLElement | null>, delayMs = 0): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    element.style.setProperty('--reveal-delay', `${String(delayMs)}ms`);
    element.dataset.reveal = 'pending';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.dataset.reveal = 'visible';
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref, delayMs]);
}
