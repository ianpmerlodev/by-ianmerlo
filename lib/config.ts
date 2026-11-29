// ====== CONFIGURÁ ESTO ======
export const WHATSAPP = '549XXXXXXXXXX'; // código de país + área + número, sin + ni espacios. Ej: 5491123456789
export const EMAIL = 'tu@mail.com';
export const SITE_URL = 'https://ianpmerlodev.github.io/by-ianmerlo'; // cambiá cuando tengas dominio propio
export const SOCIAL = {
  instagram: '#',
  tiktok: '#',
  behance: '#',
  linkedin: '#',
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
