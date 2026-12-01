import type { Metadata, Viewport } from 'next';
import { Inter_Tight, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL } from '@/lib/config';
import './globals.css';

const inter = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const title = 'by.ianmerlo — Webs que cargan rápido y venden más';
const description =
  'Diseño y desarrollo webs desde cero y optimizo las que ya tenés para que carguen al instante, aparezcan en Google y conviertan visitas en clientes.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + '/'),
  title,
  description,
  // La misma página vive en Vercel y en GitHub Pages: le decimos a Google cuál es la oficial.
  alternates: { canonical: SITE_URL + '/' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL + '/',
    siteName: 'by.ianmerlo',
    title,
    description: 'Diseño web, optimización, SEO técnico y tiendas Tiendanube.',
    images: [{ url: 'og.png', width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, images: ['og.png'] },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230E0F12'/%3E%3Ccircle cx='16' cy='16' r='7' fill='%232F5BFF'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E0F12',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable}`}>
      <head>
        {/* Activa la aparición al deslizar antes del primer pintado (evita parpadeo). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('rv-on');setTimeout(function(){if(!window.__rv)d.classList.remove('rv-on')},3000)}",
          }}
        />
      </head>
      <body>
        {children}
        {/* Solo en los builds de Vercel: en GitHub Pages el script de analytics no existe y daría 404. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
