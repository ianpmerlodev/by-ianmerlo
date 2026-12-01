'use client';

import { useRef, useState } from 'react';
import { SERVICES, waLink, type Service } from '@/lib/config';
import { useService } from './ServiceContext';
import s from './Contact.module.css';

export default function ContactForm() {
  const { service, setService } = useService();
  const [error, setError] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const nombre = get('nombre');

    if (!nombre) {
      setError(true);
      nameRef.current?.focus();
      return;
    }
    setError(false);

    const empresa = get('empresa');
    const web = get('web');
    const lines = [
      '¡Hola Ian! Quiero pedir un presupuesto.',
      '',
      `• Nombre: ${nombre}`,
      empresa ? `• Marca/empresa: ${empresa}` : null,
      `• Servicio: ${service}`,
      web ? `• Web actual: ${web}` : null,
    ].filter(l => l !== null);

    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  }

  return (
    <form className={s.form} onSubmit={onSubmit} noValidate data-rv>
      <h3>Pedí tu presupuesto</h3>
      <label>
        Nombre
        <input
          ref={nameRef}
          type="text"
          name="nombre"
          autoComplete="name"
          required
          aria-invalid={error || undefined}
          aria-describedby={error ? 'form-error' : undefined}
          onInput={() => error && setError(false)}
        />
      </label>
      <label>
        Marca o empresa
        <input type="text" name="empresa" autoComplete="organization" />
      </label>
      <label>
        Servicio
        <select name="servicio" value={service} onChange={e => setService(e.target.value as Service)}>
          {SERVICES.map(sv => (
            <option key={sv}>{sv}</option>
          ))}
        </select>
      </label>
      <label>
        Tu web actual (opcional)
        <input type="text" name="web" inputMode="url" placeholder="tumarca.com" />
      </label>
      {error && (
        <p id="form-error" className={s.error} role="alert">
          Decime tu nombre para poder responderte.
        </p>
      )}
      <button type="submit" className="btn btn-dark">
        Enviar por WhatsApp →
      </button>
    </form>
  );
}
