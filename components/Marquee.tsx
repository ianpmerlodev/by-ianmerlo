'use client';

import { useEffect, useRef } from 'react';
import s from './Marquee.module.css';

const TEXT = 'Diseño web ✦ Optimización ✦ SEO técnico ✦ Tiendanube ✦ Landing pages ✦ Velocidad ✦ Conversión ✦';

/**
 * Marquesina que avanza sola y se acelera según la velocidad con la que deslizás
 * (y cambia de sentido si subís). Solo corre mientras está en pantalla.
 */
export default function Marquee() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    const box = wrap.current;
    if (!el || !box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let x = 0;
    let boost = 0; // px por segundo extra, según el scroll
    let lastY = window.scrollY;
    let lastT = performance.now();
    let raf = 0;
    let visible = false;

    const onScroll = () => {
      const y = window.scrollY;
      boost += (y - lastY) * 18;
      boost = Math.max(-2400, Math.min(2400, boost));
      lastY = y;
    };

    const loop = (t: number) => {
      const dt = Math.min((t - lastT) / 1000, 0.05);
      lastT = t;
      const half = el.scrollWidth / 2;
      const base = half / 30; // una vuelta cada 30 s, como antes
      x -= (base + boost) * dt;
      boost *= Math.pow(0.04, dt); // vuelve a la velocidad normal en ~1 s
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        lastT = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(box);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} className={s.marquee} aria-hidden="true">
      <div ref={track} className={s.track}>
        <span>{TEXT}</span>
        <span>{TEXT}</span>
      </div>
    </div>
  );
}
