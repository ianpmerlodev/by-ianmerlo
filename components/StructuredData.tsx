import { EMAIL, SERVICES, SITE_URL, SOCIAL, WHATSAPP } from '@/lib/config';

/** Datos estructurados (schema.org) para que Google entienda quién sos y qué ofrecés. */
export default function StructuredData() {
  const sameAs = Object.values(SOCIAL).filter(u => u.startsWith('http'));
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'by.ianmerlo',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og.png`,
    description:
      'Diseño y desarrollo web desde cero, optimización de velocidad y SEO técnico, y tiendas Tiendanube.',
    email: EMAIL,
    telephone: `+${WHATSAPP}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'La Plata',
      addressRegion: 'Buenos Aires',
      addressCountry: 'AR',
    },
    areaServed: { '@type': 'Country', name: 'Argentina' },
    founder: { '@type': 'Person', name: 'Ian Merlo' },
    knowsLanguage: 'es',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios',
      itemListElement: SERVICES.map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
