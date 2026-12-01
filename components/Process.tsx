import { asset } from '@/lib/asset';
import s from './Process.module.css';

const STEPS = [
  ['Me escribís', 'Contame qué necesitás. Respondo en menos de 24 h hábiles.'],
  ['Definimos el plan', 'Objetivos, secciones, plazos y presupuesto cerrado.'],
  ['Diseño y desarrollo', 'Ves avances y pedís ajustes en cada etapa.'],
  ['Lanzamiento', 'Publicamos, medimos y seguimos optimizando.'],
];

export default function Process() {
  return (
    <section id="proceso" className="sec light">
      <div className={`w ${s.col}`}>
        <div className="sec-head" data-rv>
          <div className="sec-title">
            <span className="lb c-blue">(04) — Proceso</span>
            <h2 className="h2">Simple, claro y sin vueltas</h2>
          </div>
          <img src={asset('/assets/ian-notas.webp')} width={316} height={321} alt="Ian tomando notas" className="stk a3 deco" data-speed="0.1" loading="lazy" decoding="async" />
        </div>
        <ol className={`grid ${s.steps}`}>
          {STEPS.map(([title, text], i) => (
            <li key={title} data-rv>
              <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
