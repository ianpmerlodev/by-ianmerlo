'use client';

import { useEffect } from 'react';

/**
 * Marca con data-offscreen las secciones que no se ven, y el CSS pausa sus animaciones.
 * En celulares esto libera mucho trabajo: solo se anima lo que está en pantalla.
 */
export default function MotionObserver() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll<HTMLElement>('main > section, main > div, footer');
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.removeAttribute('data-offscreen');
          else e.target.setAttribute('data-offscreen', '');
        }
      },
      { rootMargin: '100px 0px' },
    );
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, []);

  return null;
}
