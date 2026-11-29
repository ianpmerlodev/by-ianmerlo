'use client';

import { useEffect, useRef } from 'react';

/** Video en loop que solo se reproduce cuando está en pantalla (ahorra batería y datos). */
export default function AutoplayVideo(props: React.VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} autoPlay muted loop playsInline preload="metadata" {...props} />;
}
