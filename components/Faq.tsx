import { asset } from '@/lib/asset';
import s from './Faq.module.css';

const QA = [
  ['¿Cuánto tarda una web?', '[Tu respuesta: plazos típicos por tipo de proyecto.]'],
  ['¿Podés optimizar una web que no hiciste vos?', '[Tu respuesta.]'],
  ['¿Incluye dominio y hosting?', '[Tu respuesta.]'],
  ['¿Cómo se paga?', '[Tu respuesta: anticipo, cuotas, medios de pago.]'],
  ['¿Puedo pedir cambios después?', '[Tu respuesta: rondas de cambios incluidas.]'],
  ['¿Cómo reservo mi lugar?', '[Tu respuesta.]'],
];

export default function Faq() {
  return (
    <section id="faq" className="sec">
      <div className={`w ${s.inner}`}>
        <div className={s.head}>
          <span className="lb c-violet" data-rv>(07) — FAQ</span>
          <h2 className={`glow ${s.title}`} data-rv>Lo que suelen preguntarme</h2>
          <img src={asset('/assets/ian-duda.webp')} width={303} height={309} alt="Ian con una duda" className={`stk a2 a3 ${s.img}`} data-speed="0.1" loading="lazy" decoding="async" />
        </div>
        <div className={s.list}>
          {QA.map(([q, a]) => (
            <details key={q} data-rv>
              <summary>
                {q}
                <span className={s.pm} aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
