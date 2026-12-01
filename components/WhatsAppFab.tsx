'use client';

import { useEffect, useState } from 'react';
import { waLink } from '@/lib/config';
import s from './WhatsAppFab.module.css';

/**
 * Botón flotante de WhatsApp. Aparece al pasar el hero (ahí ya están los botones grandes)
 * y se oculta en la sección de contacto, donde sería redundante.
 */
export default function WhatsAppFab() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    const contact = document.getElementById('contacto');
    if (!hero || !contact || !('IntersectionObserver' in window)) {
      setHeroVisible(false);
      return;
    }
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.target === hero) setHeroVisible(e.isIntersecting);
        if (e.target === contact) setContactVisible(e.isIntersecting);
      }
    });
    io.observe(hero);
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  const shown = !heroVisible && !contactVisible;

  return (
    <a
      className={`${s.fab} ${shown ? s.shown : ''}`}
      href={waLink('¡Hola Ian! Vi tu web y quiero consultar por un proyecto.')}
      target="_blank"
      rel="noopener"
      aria-label="Escribime por WhatsApp"
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.74A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-1.98 0-3.92-.53-5.61-1.53l-.4-.24-3.96 1.03 1.06-3.86-.26-.4A10.57 10.57 0 0 1 5.4 16c0-5.86 4.77-10.62 10.64-10.62 5.86 0 10.6 4.76 10.6 10.62 0 5.86-4.74 10.62-10.6 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z"
        />
      </svg>
      <span className={s.label}>Escribime</span>
    </a>
  );
}
