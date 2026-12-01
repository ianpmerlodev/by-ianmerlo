import s from './Marquee.module.css';

const TEXT = 'Diseño web ✦ Optimización ✦ SEO técnico ✦ Tiendanube ✦ Landing pages ✦ Velocidad ✦ Conversión ✦';

export default function Marquee() {
  return (
    <div className={s.marquee} aria-hidden="true">
      <div className={s.track} data-anim>
        <span>{TEXT}</span>
        <span>{TEXT}</span>
      </div>
    </div>
  );
}
