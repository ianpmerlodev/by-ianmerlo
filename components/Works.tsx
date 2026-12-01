import { asset } from '@/lib/asset';
import AutoplayVideo from './AutoplayVideo';
import s from './Works.module.css';

type Work = { label: string; video?: string; poster?: string; alt?: string };

// Para sumar un trabajo: subí el video a public/assets y completá video/poster.
const WORKS: Work[] = [
  {
    label: 'Downtown Girls · Tiendanube',
    video: '/assets/downtown-girls.mp4',
    poster: '/assets/downtown-girls.jpg',
    alt: 'Recorrido por la tienda Downtown Girls',
  },
  { label: '[Marca] · [Tipo]' },
  { label: '[Marca] · [Tipo]' },
  { label: '[Marca] · [Tipo]' },
];

export default function Works() {
  return (
    <section id="trabajos" className={`sec ${s.works}`}>
      <div className={`w ${s.col}`}>
        <div className={s.head}>
          <span className="lb c-violet" data-rv>(02) — Trabajos</span>
          <h2 className="glow" data-rv>
            De tiendas a <span className="shine" data-text="marcas.">marcas.</span>
          </h2>
          <p data-rv>Tiendas reales, en movimiento. Tocá una para verla de principio a fin.</p>
        </div>

        <div className={s.phones}>
          {WORKS.map((w, i) => (
            <figure key={i} className={s.phone} data-rv>
              <div className={s.frame}>
                {w.video ? (
                  <AutoplayVideo src={asset(w.video)} poster={w.poster && asset(w.poster)} aria-label={w.alt} className={s.media} />
                ) : (
                  <div className={`ph ${s.media} ${s.empty}`}>Video {i + 1}</div>
                )}
              </div>
              <figcaption className={`lb ${s.caption}`}>{w.label}</figcaption>
            </figure>
          ))}
        </div>

        <div className={s.logos} data-rv>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={`ph ${s.logo}`}>Logo cliente</div>
          ))}
        </div>
      </div>
    </section>
  );
}
