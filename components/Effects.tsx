'use client';

import { useEffect } from 'react';

/**
 * Efectos de scroll y mouse, todos con propiedades que maneja la GPU (opacity, translate, transform):
 *  - [data-rv]     aparece al entrar en pantalla (de a uno si hay varios hermanos)
 *  - [data-speed]  parallax: se mueve a otra velocidad al deslizar (ej. data-speed="0.1")
 *  - [data-tilt]   se inclina en 3D siguiendo el mouse (solo computadora)
 *  - [data-spot]   luz que sigue al mouse dentro de su sección (solo computadora)
 * Con "reducir movimiento" activado en el sistema, solo se muestran los elementos, sin animar.
 */
export default function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: (() => void)[] = [];
    (window as unknown as { __rv?: boolean }).__rv = true;

    /* ---------- Aparición al deslizar ---------- */
    const rvEls = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]'));
    if (reduce || !('IntersectionObserver' in window)) {
      rvEls.forEach(el => el.classList.add('in'));
    } else {
      rvEls.forEach(el => {
        const siblings = Array.from(el.parentElement?.children ?? []).filter(c => c.hasAttribute('data-rv'));
        const i = Math.min(siblings.indexOf(el), 5);
        if (i > 0) el.style.setProperty('--rv-d', `${i * 90}ms`);
      });
      const io = new IntersectionObserver(
        entries =>
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      rvEls.forEach(el => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    if (reduce) return () => cleanups.forEach(c => c());

    /* ---------- Parallax ---------- */
    const pxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-speed]'));
    if (pxEls.length) {
      const near = new Set<HTMLElement>();
      const pio = new IntersectionObserver(
        entries => entries.forEach(e => (e.isIntersecting ? near.add(e.target as HTMLElement) : near.delete(e.target as HTMLElement))),
        { rootMargin: '200px 0px' },
      );
      pxEls.forEach(el => pio.observe(el));
      const mobile = window.matchMedia('(max-width: 600px)');
      let raf = 0;
      const update = () => {
        raf = 0;
        const vh = window.innerHeight;
        const k = mobile.matches ? 0.5 : 1;
        near.forEach(el => {
          // Se mide el padre (que no se mueve) para no realimentar el cálculo.
          const r = (el.parentElement ?? el).getBoundingClientRect();
          const offset = r.top + r.height / 2 - vh / 2;
          const y = -offset * Number(el.dataset.speed) * k;
          el.style.translate = `0 ${y.toFixed(1)}px`;
        });
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      cleanups.push(() => {
        pio.disconnect();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        cancelAnimationFrame(raf);
      });
    }

    if (!finePointer) return () => cleanups.forEach(c => c());

    /* ---------- Tarjetas que se inclinan ---------- */
    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach(card => {
      let raf = 0;
      let px = 0;
      let py = 0;
      const apply = () => {
        raf = 0;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
      };
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        px = (e.clientX - r.left) / r.width - 0.5;
        py = (e.clientY - r.top) / r.height - 0.5;
        if (!raf) raf = requestAnimationFrame(apply);
      };
      const enter = () => (card.style.transition = 'transform .15s ease-out');
      const leave = () => {
        cancelAnimationFrame(raf);
        raf = 0;
        card.style.transition = 'transform .6s cubic-bezier(.2,.7,.2,1)';
        card.style.transform = '';
      };
      card.addEventListener('pointerenter', enter);
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        card.removeEventListener('pointerenter', enter);
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
      });
    });

    /* ---------- Luz que sigue al mouse ---------- */
    document.querySelectorAll<HTMLElement>('[data-spot]').forEach(spot => {
      const area = spot.parentElement;
      if (!area) return;
      let raf = 0;
      let x = 0;
      let y = 0;
      const apply = () => {
        raf = 0;
        spot.style.transform = `translate(${x - spot.offsetWidth / 2}px, ${y - spot.offsetHeight / 2}px)`;
      };
      const move = (e: PointerEvent) => {
        const r = area.getBoundingClientRect();
        x = e.clientX - r.left;
        y = e.clientY - r.top;
        if (!raf) raf = requestAnimationFrame(apply);
      };
      const enter = () => spot.classList.add('on');
      const leave = () => spot.classList.remove('on');
      area.addEventListener('pointermove', move);
      area.addEventListener('pointerenter', enter);
      area.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        area.removeEventListener('pointermove', move);
        area.removeEventListener('pointerenter', enter);
        area.removeEventListener('pointerleave', leave);
      });
    });

    return () => cleanups.forEach(c => c());
  }, []);

  return null;
}
