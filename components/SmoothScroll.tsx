'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Desplazamiento suave con inercia (Lenis) para la rueda del mouse y los links internos (#seccion).
 * En pantallas táctiles se deja el scroll nativo del celular, que ya es fluido.
 * Si el sistema pide reducir movimiento, no se activa.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false, autoRaf: true });

    // Links internos: un solo desplazamiento suave, dejando lugar para el header fijo.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href')!.slice(1);
      const target = id ? document.getElementById(id) : document.body;
      if (!target) return;
      e.preventDefault();
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const y = id === 'top' || !id ? 0 : target.getBoundingClientRect().top + window.scrollY - pad;
      lenis.scrollTo(y, { duration: 1.1 });
      history.pushState(null, '', `#${id}`);
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
