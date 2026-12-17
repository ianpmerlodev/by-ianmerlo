'use client';

import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import AutoplayVideo from './AutoplayVideo';
import s from './WorksCarousel.module.css';

export type Work = { label: string; video?: string; poster?: string; alt?: string; href?: string };

/**
 * Celulares en abanico: el elegido queda al frente y los demás se inclinan detrás.
 * Se cambia deslizando (dedo o mouse), con las flechas, los puntos o el teclado.
 * Es circular: después del último vuelve el primero, así nunca queda un costado vacío.
 * Tocar el celular del frente abre esa web en otra pestaña.
 */

// Lleva x al rango [-n/2, n/2): la distancia más corta de un celular al del frente.
const wrap = (x: number, n: number) => ((((x + n / 2) % n) + n) % n) - n / 2;
export default function WorksCarousel({ works, start = 0 }: { works: Work[]; start?: number }) {
  const n = works.length;
  const [active, setActive] = useState(start);
  const [drag, setDrag] = useState(0); // desplazamiento en "celulares" mientras se arrastra
  const [dragging, setDragging] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; id: number; step: number; locked: boolean | null } | null>(null);

  const prevD = useRef<number[]>([]);
  const idx = ((active % n) + n) % n; // cuál está al frente (0..n-1)

  const go = (i: number) => setActive(i);
  // Ir a un celular puntual por el camino más corto.
  const goTo = (i: number) => setActive(active + Math.round(wrap(i - idx, n)));

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // Distancia entre celulares en pantalla = cuánto hay que arrastrar para pasar de uno.
    const cards = stage.current!.children;
    const near = cards[(idx + 1) % n];
    const center = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    };
    const step = near && near !== cards[idx] ? Math.abs(center(near) - center(cards[idx])) || 200 : 200;
    gesture.current = { x: e.clientX, y: e.clientY, id: e.pointerId, step, locked: null };
  };

  const onMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (g.locked === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      g.locked = Math.abs(dx) > Math.abs(dy); // horizontal: carrusel; vertical: deja scrollear la página
      if (!g.locked) {
        gesture.current = null;
        return;
      }
      stage.current!.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    setDrag(dx / g.step);
  };

  const onUp = (e: React.PointerEvent) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || g.id !== e.pointerId) return;
    if (g.locked) {
      const moved = Math.round(-drag);
      const extra = Math.abs(drag) > 0.18 && moved === 0 ? (drag < 0 ? 1 : -1) : 0;
      go(active + moved + extra);
    } else {
      // Toque sin arrastre sobre un celular de costado: traerlo al frente.
      const card = (e.target as Element).closest<HTMLElement>('[data-i]');
      if (!card) return endGesture();
      const i = Number(card.dataset.i);
      if (i === idx) {
        const href = works[i].href;
        if (href) window.open(href, '_blank', 'noopener');
      } else goTo(i);
    }
    endGesture();
  };

  function endGesture() {
    setDrag(0);
    setDragging(false);
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(active + 1);
    else if (e.key === 'ArrowLeft') go(active - 1);
    else return;
    e.preventDefault();
  };

  const ds: number[] = [];
  useEffect(() => {
    prevD.current = ds;
  });

  return (
    <div className={s.wrap} data-rv>
      <div
        ref={stage}
        className={`${s.stage} ${dragging ? s.dragging : ''}`}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Trabajos"
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
        onDragStart={e => e.preventDefault()}
      >
        {works.map((w, i) => {
          const d = wrap(i - active + drag, n);
          const a = Math.abs(d);
          // El que da la vuelta (de un extremo al otro) salta sin animarse por detrás de los demás.
          const jump = prevD.current[i] !== undefined && Math.abs(d - prevD.current[i]) > n / 2;
          ds[i] = d;
          const edge = n / 2 - 0.15; // se desvanece justo antes de dar la vuelta
          return (
            <figure
              key={i}
              data-i={i}
              className={`${s.phone} ${i === idx ? s.current : ''} ${jump ? s.jump : ''}`}
              style={{ '--d': d, '--a': Math.min(a, 2.5), zIndex: 10 - Math.round(a), opacity: Math.max(0, Math.min(1, (edge - a) / 0.35)) } as React.CSSProperties}
              aria-hidden={i !== idx}
              aria-label={`${i + 1} de ${n}: ${w.label}`}
            >
              <div className={s.frame}>
                {w.video ? (
                  <AutoplayVideo src={asset(w.video)} poster={w.poster && asset(w.poster)} aria-label={w.alt} className={s.media} />
                ) : (
                  <div className={`${s.media} ${s.empty}`}>Video {i + 1}</div>
                )}
                <span className={s.shade} />
              </div>
            </figure>
          );
        })}
      </div>

      <div className={s.controls}>
        <button type="button" className={s.arrow} onClick={() => go(active - 1)} aria-label="Trabajo anterior">
          ←
        </button>
        <div className={s.info}>
          <p className={`lb ${s.caption}`} aria-live="polite">
            {works[idx].label}
          </p>
          {works[idx].href && (
            <a className={s.visit} href={works[idx].href} target="_blank" rel="noopener noreferrer">
              Ver la web ↗
            </a>
          )}
          <div className={s.dots}>
            {works.map((w, i) => (
              <button
                key={i}
                type="button"
                className={`${s.dot} ${i === idx ? s.dotOn : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Ver trabajo ${i + 1}`}
                aria-current={i === idx}
              />
            ))}
          </div>
        </div>
        <button type="button" className={s.arrow} onClick={() => go(active + 1)} aria-label="Trabajo siguiente">
          →
        </button>
      </div>
    </div>
  );
}
