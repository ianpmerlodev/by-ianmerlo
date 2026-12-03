import { asset } from '@/lib/asset';
import type { Service } from '@/lib/config';
import { ServiceLink } from './ServiceContext';
import s from './Pricing.module.css';

// Precios de lanzamiento (ARS). Actualizalos acá cada 2–3 meses por la inflación.
type Plan = {
  label: string;
  from?: boolean; // muestra "desde" antes del precio
  price: string;
  period?: string;
  desc: string;
  includes: string[];
  service: Service;
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    label: 'Optimización web',
    from: true,
    price: '$90.000',
    desc: 'Para webs lentas o que no generan consultas.',
    includes: ['Diagnóstico con PageSpeed', 'Velocidad y SEO técnico', 'Informe de antes y después'],
    service: 'Optimización web',
    cta: 'Cotizar optimización',
  },
  {
    label: 'Landing page · Más elegida',
    price: '$190.000',
    desc: 'Una página pensada para convertir, lista en 7 a 10 días.',
    includes: [
      'Hasta 6 secciones, diseño a medida',
      'Adaptada a celular',
      'WhatsApp o formulario de contacto',
      'SEO básico y publicación',
      '2 rondas de cambios',
    ],
    service: 'Landing page',
    cta: 'Pedí tu presupuesto →',
    featured: true,
  },
  {
    label: 'Web completa',
    from: true,
    price: '$350.000',
    desc: 'Sitio de 4 a 5 páginas para tu marca o negocio.',
    includes: ['Inicio, servicios, nosotros y contacto', 'Adaptada a celular', 'SEO básico y publicación'],
    service: 'Web desde cero',
    cta: 'Cotizar web',
  },
];

const EXTRAS: Plan[] = [
  {
    label: 'Tienda online',
    from: true,
    price: '$250.000',
    desc: 'Puesta a punto en Tiendanube: diseño del tema, configuración y hasta 20 productos.',
    includes: [],
    service: 'Tienda online',
    cta: 'Cotizar tienda →',
  },
  {
    label: 'Mantenimiento',
    price: '$30.000',
    period: '/mes',
    desc: 'Hasta 2 horas de cambios por mes y control de que todo siga rápido y funcionando.',
    includes: [],
    service: 'Mantenimiento',
    cta: 'Consultar plan →',
  },
];

function Price({ p }: { p: Plan }) {
  return (
    <p className={s.amt}>
      {p.from && <span className={s.from}>desde </span>}
      {p.price}
      {p.period && <span className={s.period}>{p.period}</span>}
    </p>
  );
}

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
            <p>
              <strong className={s.launch}>Precios de lanzamiento</strong> para los primeros 5 proyectos. Cupos
              limitados por mes.
            </p>
            <img src={asset('/assets/ian-feliz.webp')} width={320} height={338} alt="Ian feliz" className={`stk a4 ${s.noteImg}`} data-speed="0.08" loading="lazy" decoding="async" />
          </div>
        </div>

        <div className={`grid ${s.grid}`}>
          {PLANS.map(p => (
            <div key={p.label} className={`${s.plan} ${p.featured ? s.featured : ''}`} data-rv data-tilt>
              <span className={`lb ${p.featured ? 'c-blue' : 'c-mute'}`}>{p.label}</span>
              <Price p={p} />
              <p className={s.desc}>{p.desc}</p>
              <ul className={s.list}>
                {p.includes.map(i => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <ServiceLink service={p.service} className={`btn ${p.featured ? 'btn-blue' : 'btn-ghost'} ${s.cta}`}>
                {p.cta}
              </ServiceLink>
            </div>
          ))}
        </div>

        <div className={`grid ${s.extras}`}>
          {EXTRAS.map(p => (
            <div key={p.label} className={s.extra} data-rv>
              <div className={s.extraHead}>
                <span className="lb c-mute">{p.label}</span>
                <Price p={p} />
              </div>
              <p className={s.desc}>{p.desc}</p>
              <ServiceLink service={p.service} className={s.link}>
                {p.cta}
              </ServiceLink>
            </div>
          ))}
        </div>

        <p className={s.terms} data-rv>
          Precios en pesos argentinos. Se abona 50% para empezar y 50% al entregar. Dominio y hosting no incluidos.
        </p>
      </div>
    </section>
  );
}
