import { asset } from '@/lib/asset';
import s from './About.module.css';

const STATS = [
  ['+12', 'webs publicadas'],
  ['+7', 'años de experiencia'],
  ['<24h', 'tiempo de respuesta'],
];

export default function About() {
  return (
    <section className="sec light">
      <div className={`w ${s.about}`}>
        <div className={s.copy}>
          <span className="lb c-blue" data-rv>(01) — Sobre mí</span>
          <h2 className="h2" data-rv>
            Tu negocio no necesita otra web linda. <span className="c-mute">Necesita una que funcione.</span>
          </h2>
          <p className={s.text} data-rv>
            Soy Ian Merlo. Creo y optimizo páginas web con un objetivo claro: que cada visita tenga más
            chances de convertirse en cliente. Hace 7 años que diseño y desarrollo webs, y ya publiqué más de 12
            sitios para marcas, emprendimientos y tiendas online. Me enfoco en que carguen rápido, se vean bien en el
            celular y lleven a la gente a escribirte o comprar.
          </p>
          <div className={s.stats} data-rv>
            {STATS.map(([n, label]) => (
              <div key={label}>
                <p className={s.stat}>{n}</p>
                <p className={s.statLabel}>{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={s.card} data-rv>
          <span className={`lb ${s.cardLabel}`}>Mate en mano, web en marcha</span>
          <img src={asset('/assets/ian-mate.webp')} width={286} height={312} alt="Ian tomando mate" className="stk a4" data-speed="0.05" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  );
}
