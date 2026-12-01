import { asset } from '@/lib/asset';
import { EMAIL, waLink } from '@/lib/config';
import ContactForm from './ContactForm';
import s from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contacto" className={`sec ${s.contact}`}>
      <div className={`w ${s.inner}`}>
        <div className={s.copy}>
          <img src={asset('/assets/ian-saludando.webp')} width={297} height={313} alt="Ian saludando" className={`stk a2 ${s.wave}`} data-speed="0.08" loading="lazy" decoding="async" />
          <span className="lb c-pale" data-rv>(06) — Contacto</span>
          <h2 className="glw" data-rv>Hagamos que tu web trabaje por vos.</h2>
          <div className={`row ${s.links}`} data-rv>
            <a className="btn btn-dark" href={waLink('¡Hola Ian! Quiero consultar por una web.')} target="_blank" rel="noopener">
              WhatsApp →
            </a>
            <a className="btn btn-outline-w" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
