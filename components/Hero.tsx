import { asset } from '@/lib/asset';
import s from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={s.hero}>
      <div className={s.spot} data-spot aria-hidden="true" />
      <div className={`w ${s.inner}`}>
        <div className={s.copy}>
          <span className={`lb ${s.kicker}`}>
            <span className={s.live} />
            Agenda abierta · Creador y optimizador web
          </span>
          <h1 className="glow">
            Webs que cargan rápido y <span className="shine" data-text="venden más.">venden más.</span>
          </h1>
          <p className={s.lead}>
            Diseño y desarrollo sitios desde cero, y optimizo los que ya tenés para que carguen al
            instante, aparezcan en Google y conviertan visitas en clientes.
          </p>
          <div className={`row ${s.ctas}`}>
            <a className="btn btn-blue" href="#contacto">Pedí tu presupuesto →</a>
            <a className="btn btn-ghost" href="#trabajos">Ver trabajos</a>
          </div>
        </div>

        <div className={s.vis} data-speed="0.08">
          <div className={s.browser}>
            <div className={s.bar}>
              <span className={s.light} />
              <span className={s.light} />
              <span className={s.light} />
              <span className={s.url}>downtowntienda.mitiendanube.com</span>
            </div>
            <img
              className={s.shot}
              src={asset('/assets/downtown-tienda.webp')}
              width={1200}
              height={758}
              alt="Inicio de la tienda online de Downtown, hecha en Tiendanube"
              fetchPriority="high"
            />
          </div>
          <img
            src={asset('/assets/ian-hero.webp')} width={282} height={708}
            alt="Ilustración de Ian Merlo"
            className={`stk ${s.ian}`}
            fetchPriority="high"
            data-speed="0.06"
          />
          <div className={`${s.badge} ${s.ps}`} data-speed="0.14">
            <span className="lb">PageSpeed</span>
            <span className={s.big}>
              96<small>/100</small>
            </span>
          </div>
          <div className={`${s.badge} ${s.load}`} data-speed="-0.06">
            <span className="lb">Carga</span>
            <span className={s.big}>&lt;1s</span>
          </div>
        </div>
      </div>
    </section>
  );
}
