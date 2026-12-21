'use client';

import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  '.section-heading',
  '.experience-card',
  '.project',
  '.certificate',
  '.skills-intro',
  '.skill-row',
  '.journey-grid',
  '.writing-title',
  '.writing-list article',
  '.contact-copy',
  '.contact-form',
].join(', ');

/** Scroll reveals and the pointer spotlight. Disabled entirely for reduced-motion users. */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const root = document.documentElement;
    const items = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
    items.forEach((item, index) => {
      item.classList.add('reveal-item');
      item.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
    });
    root.classList.add('motion-ready');

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px' },
    );
    items.forEach((item) => observer.observe(item));

    let frame = 0;
    const onPointer = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--pointer-x', `${event.clientX}px`);
        root.style.setProperty('--pointer-y', `${event.clientY}px`);
      });
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      root.classList.remove('motion-ready');
    };
  }, []);

  return null;
}
