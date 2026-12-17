import WorksCarousel, { type Work } from './WorksCarousel';
import s from './Works.module.css';

// Para sumar un trabajo: subí el video (vertical, grabado en el celular) a public/assets
// y agregalo acá. `href` es la web que se abre al tocar el celular del frente.
const WORKS: Work[] = [
  {
    label: 'Downtown Girls · Tiendanube',
    video: '/assets/downtown-girls.mp4',
    poster: '/assets/downtown-girls.jpg',
    alt: 'Recorrido por la tienda Downtown Girls',
    href: 'https://downtowngirls.mitiendanube.com/',
  },
  {
    label: 'Downtown · Tiendanube',
    video: '/assets/downtown-tienda.mp4',
    poster: '/assets/downtown-tienda.jpg',
    alt: 'Recorrido por la tienda de ropa streetwear Downtown',
    href: 'https://downtowntienda.mitiendanube.com/',
  },
  {
    label: 'Gazebos Platense · Landing page',
    video: '/assets/gazebos-platense.mp4',
    poster: '/assets/gazebos-platense.jpg',
    alt: 'Recorrido por la landing de Gazebos Platense',
    href: 'https://gazebos-platense.vercel.app/',
  },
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
          <p data-rv>Webs reales, en movimiento. Deslizá para ver cada una y tocá el celular para abrirla.</p>
        </div>

        <WorksCarousel works={WORKS} start={1} />
      </div>
    </section>
  );
}
