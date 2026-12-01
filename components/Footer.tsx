import { asset } from '@/lib/asset';
import { SOCIAL } from '@/lib/config';
import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={s.ft}>
      <div className={`w ${s.col}`}>
        <div className={s.top} data-rv>
          <p className={`glow ${s.brand}`}>by.ianmerlo</p>
          <img src={asset('/assets/ian-enamorado.webp')} width={307} height={299} alt="Ian enamorado" className={`stk a4 a3 ${s.img}`} data-speed="0.08" loading="lazy" decoding="async" />
        </div>
        <div className={s.bottom}>
          <div className={s.social}>
            <a href={SOCIAL.instagram}>Instagram</a>
            <a href={SOCIAL.tiktok}>TikTok</a>
            <a href={SOCIAL.behance}>Behance</a>
            <a href={SOCIAL.linkedin}>LinkedIn</a>
          </div>
          <span>[Ciudad], Argentina · © {new Date().getFullYear()} Ian Merlo</span>
        </div>
      </div>
    </footer>
  );
}
