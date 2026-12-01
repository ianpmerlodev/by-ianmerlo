'use client';

import { useEffect, useState } from 'react';
import s from './Header.module.css';

const LINKS = [
  ['#trabajos', 'Trabajos'],
  ['#servicios', 'Servicios'],
  ['#proceso', 'Proceso'],
  ['#precios', 'Precios'],
  ['#faq', 'FAQ'],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`${s.hd} ${scrolled ? s.scrolled : ''}`}>
      <div className={`w ${s.inner}`}>
        <a href="#top" className={s.brand}>
          <span className="dot" />
          by.ianmerlo
        </a>
        <nav id="nav" aria-label="Principal" className={`${s.nav} ${open ? s.open : ''}`}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className={s.actions}>
          <a className={`btn btn-light ${s.cta}`} href="#contacto">
            Hablemos ↗
          </a>
          <button
            type="button"
            className={s.menu}
            aria-controls="nav"
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(o => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
