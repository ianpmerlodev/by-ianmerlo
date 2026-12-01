import { asset } from '@/lib/asset';
import { ServiceLink } from './ServiceContext';
import s from './Services.module.css';

export default function Services() {
  return (
    <section id="servicios" className={`sec ${s.services}`}>
      <div className={`w ${s.col}`}>
        <div className="sec-head" data-rv>
          <div className="sec-title">
            <span className="lb c-violet">(03) — Servicios</span>
            <h2 className="h2 glow">Cuatro formas de hacer crecer tu web</h2>
          </div>
          <img src={asset('/assets/ian-laptop.webp')} width={311} height={311} alt="Ian trabajando en su laptop" className="stk a2 deco" data-speed="0.1" loading="lazy" decoding="async" />
        </div>

        <div className={`grid ${s.grid}`}>
          <article className={`${s.card} ${s.blue}`} data-rv data-tilt>
            <span className="lb">01</span>
            <h3>Web desde cero</h3>
            <p>Diseño y desarrollo completo, rápido desde el día uno y pensado para convertir.</p>
            <p className={`lb ${s.ideal}`}>Ideal: marcas nuevas · profesionales</p>
            <ServiceLink service="Web desde cero" className="btn btn-white">Quiero este →</ServiceLink>
          </article>

          <article className={`${s.card} ${s.light}`} data-rv data-tilt>
            <img src={asset('/assets/ian-preocupado.webp')} width={260} height={281} alt="Ian preocupado por una web lenta" className={`stk ${s.peek}`} loading="lazy" decoding="async" />
            <span className="lb c-blue">02</span>
            <h3>Optimización web</h3>
            <p>Velocidad, SEO técnico y mejoras de conversión sobre tu web actual, con informe de antes y después.</p>
            <p className={`lb ${s.ideal}`}>Ideal: webs lentas o sin consultas</p>
            <ServiceLink service="Optimización web" className="btn btn-dark">Quiero este →</ServiceLink>
          </article>

          <article className={`${s.card} ${s.dark}`} data-rv data-tilt>
            <span className="lb c-violet">03</span>
            <h3 className={s.sm}>Tienda online</h3>
            <p>Diseño y puesta a punto en Tiendanube y otras plataformas.</p>
            <ServiceLink service="Tienda online" className={s.link}>Cotizar tienda →</ServiceLink>
          </article>

          <article className={`${s.card} ${s.dark}`} data-rv data-tilt>
            <span className="lb c-violet">04</span>
            <h3 className={s.sm}>Mantenimiento</h3>
            <p>Cambios, actualizaciones y monitoreo mensual, sin que te preocupes.</p>
            <ServiceLink service="Mantenimiento" className={s.link}>Consultar plan →</ServiceLink>
          </article>
        </div>
      </div>
    </section>
  );
}
