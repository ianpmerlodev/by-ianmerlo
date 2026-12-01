import { asset } from '@/lib/asset';
import type { Service } from '@/lib/config';
import { ServiceLink } from './ServiceContext';
import s from './Pricing.module.css';

type Plan = { label: string; price: string; desc: string; service: Service; cta: string; featured?: boolean };

const PLANS: Plan[] = [
  { label: 'Optimización', price: 'A medida', desc: 'Según el estado actual de tu web.', service: 'Optimización web', cta: 'Cotizar' },
  {
    label: 'Landing page · Más elegida',
    price: 'Desde [TU PRECIO]',
    desc: 'Diseño, desarrollo, optimización y publicación.',
    service: 'Landing page',
    cta: 'Pedí tu presupuesto →',
    featured: true,
  },
  { label: 'Web completa o tienda', price: 'A medida', desc: 'Según secciones y funciones.', service: 'Web desde cero', cta: 'Cotizar' },
];

export default function Pricing() {
  return (
    <section id="precios" className="sec">
      <div className={`w ${s.col}`}>
        <div className="sec-head" data-rv>
          <div className="sec-title">
            <span className="lb c-violet">(05) — Inversión</span>
            <h2 className="h2 glow">Precios claros</h2>
          </div>
          <div className={s.note}>
            <p>Los proyectos se toman por orden de confirmación. Cupos limitados por mes.</p>
            <img src={asset('/assets/ian-feliz.webp')} width={320} height={338} alt="Ian feliz" className={`stk a4 ${s.noteImg}`} data-speed="0.08" loading="lazy" decoding="async" />
          </div>
        </div>
        <div className={`grid ${s.grid}`}>
          {PLANS.map(p => (
            <div key={p.label} className={`${s.plan} ${p.featured ? s.featured : ''}`} data-rv data-tilt>
              <span className={`lb ${p.featured ? 'c-blue' : 'c-mute'}`}>{p.label}</span>
              <p className={s.amt}>{p.price}</p>
              <p className={s.desc}>{p.desc}</p>
              <ServiceLink service={p.service} className={`btn ${p.featured ? 'btn-blue' : 'btn-ghost'} ${s.cta}`}>
                {p.cta}
              </ServiceLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
