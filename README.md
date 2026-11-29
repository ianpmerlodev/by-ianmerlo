# by.ianmerlo — Landing

Landing personal de Ian Merlo: diseño y optimización web.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules · exportación estática.

Online: https://ianpmerlodev.github.io/by-ianmerlo/

## Empezar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera el sitio estático en out/
```

## Estructura

```
app/
  layout.tsx        metadata (SEO, Open Graph), fuentes, viewport
  page.tsx          arma la página con las secciones
  globals.css       tokens de color, botones, utilidades y animaciones compartidas
components/
  Header            menú sticky + hamburguesa en mobile   (client)
  Hero, Marquee, About, Works, Services, Process, Pricing, Contact, Faq, Footer
  ContactForm       formulario → mensaje de WhatsApp     (client)
  ServiceContext    botones "Quiero este / Cotizar" preseleccionan el servicio en el form
  AutoplayVideo     video que solo se reproduce cuando está en pantalla
  *.module.css      estilos de cada sección
lib/
  config.ts         WhatsApp, mail, redes, URL del sitio, lista de servicios
  asset.ts          prefija rutas de /public con el basePath
public/assets/      ilustraciones y videos
```

## Configurar

Todo lo editable está en `lib/config.ts` (WhatsApp, mail, redes, URL del sitio).

Los textos pendientes están entre corchetes en los componentes (`[XX]`, `[TU PRECIO]`, `[Ciudad]`, respuestas en `Faq.tsx`, trabajos en `Works.tsx`, etc.).

## Deploy

Cada push a `main` dispara `.github/workflows/deploy.yml`, que hace el build y publica en GitHub Pages
con `NEXT_PUBLIC_BASE_PATH=/by-ianmerlo`.

Si pasás a Vercel o a un dominio propio en la raíz, no hace falta el basePath: dejá la variable vacía.
