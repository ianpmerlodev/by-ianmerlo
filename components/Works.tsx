import WorksCarousel, { type Work } from './WorksCarousel';
import s from './Works.module.css';

// Para sumar un trabajo: subí el video a public/assets y completá video/poster.
// El del medio es el que se ve primero.
const WORKS: Work[] = [
  { label: '[Marca] · [Tipo]' },
  { label: '[Marca] · [Tipo]' },
  {
    label: 'Downtown Girls · Tiendanube',
    video: '/assets/downtown-girls.mp4',
    poster: '/assets/downtown-girls.jpg',
    alt: 'Recorrido por la tienda Downtown Girls',
  },
  {
    label: 'Downtown · Tiendanube',
    video: '/assets/downtown-tienda.mp4',
    poster: '/assets/downtown-tienda.jpg',
    alt: 'Recorrido por la tienda de ropa streetwear Downtown',
  },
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
          <p data-rv>Tiendas reales, en movimiento. Deslizá para ver cada una.</p>
        </div>

        <WorksCarousel works={WORKS} start={Math.floor(WORKS.length / 2)} />
      </div>
    </section>
  );
}
