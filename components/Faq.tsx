import { asset } from '@/lib/asset';
import s from './Faq.module.css';

const QA = [
  [
    '¿Cuánto tarda una web?',
    'Una landing page está lista en 7 a 10 días. Una web completa lleva de 2 a 3 semanas, y una tienda online de 1 a 2 semanas. El plazo corre desde que tengo tus textos, fotos y logo; si no los tenés, te ayudo a armarlos.',
  ],
  [
    '¿Podés optimizar una web que no hiciste vos?',
    'Sí. Trabajo con webs en WordPress, Tiendanube, Shopify o hechas a medida. Primero hago un diagnóstico gratis para ver qué la frena y te digo qué se puede mejorar antes de cobrarte nada.',
  ],
  [
    '¿Incluye dominio y hosting?',
    'No están incluidos, pero me encargo de todo: te digo qué comprar, lo configuro y dejo la web publicada. El dominio .com.ar se paga una vez por año en NIC Argentina y es barato. Para una landing, el hosting puede ser gratis.',
  ],
  [
    '¿Cómo se paga?',
    '50% para empezar y 50% al entregar, por transferencia o Mercado Pago. Si es un proyecto más grande, podemos dividirlo en más pagos.',
  ],
  [
    '¿Puedo pedir cambios después?',
    'Sí. Cada proyecto incluye 2 rondas de cambios. Después de la entrega, podés sumar el plan de mantenimiento ($30.000/mes) o pedir cambios puntuales que se cotizan aparte.',
  ],
  [
    '¿Cómo reservo mi lugar?',
    'Escribime por WhatsApp o desde el formulario contándome qué necesitás. En menos de 24 horas te mando una propuesta con precio y plazo. Con el 50% inicial queda reservada tu fecha.',
  ],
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
