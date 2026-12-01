'use client';

import { useEffect, useRef } from 'react';

/**
 * Video en loop que no descarga nada hasta acercarse a la pantalla (se ve el poster),
 * y se pausa cuando sale de vista. Ahorra datos y batería en celulares.
 */
export default function AutoplayVideo(props: React.VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window)) {
      if (!reduce) v.play().catch(() => {});
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduce) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: '200px 0px', threshold: 0 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} muted loop playsInline preload="none" {...props} />;
}
