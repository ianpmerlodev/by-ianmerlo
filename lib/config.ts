// ====== CONFIGURÁ ESTO ======
export const WHATSAPP = '5492215236489'; // código de país + área + número, sin + ni espacios
export const EMAIL = 'contacto.ianpmerlo@gmail.com';
export const SITE_URL = 'https://ianpmerlodev.github.io/by-ianmerlo'; // cambiá cuando tengas dominio propio
export const SOCIAL = {
  instagram: 'https://www.instagram.com/by.ianmerlo/',
  tiktok: 'https://www.tiktok.com/@by.gamma',
  linkedin: 'https://www.linkedin.com/in/ianmerlo/',
};
// ============================

export const SERVICES = [
  'Web desde cero',
  'Landing page',
  'Optimización web',
  'Tienda online',
  'Mantenimiento',
] as const;
export type Service = (typeof SERVICES)[number];

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
