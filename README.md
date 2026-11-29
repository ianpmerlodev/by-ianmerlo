# by.ianmerlo — Landing

Landing personal de Ian Merlo: diseño y optimización web.

Sitio estático (HTML + CSS + JS, sin dependencias ni build).

## Estructura

- `index.html` — la página
- `styles.css` — estilos (responsive: escritorio, tablet ≤860px, celular ≤600px)
- `main.js` — menú mobile, formulario → WhatsApp, links de contacto
- `assets/` — ilustraciones y video

## Configurar

En las primeras líneas de `main.js`:

```js
const WHATSAPP = '549XXXXXXXXXX'; // código país + área + número, sin + ni espacios
const EMAIL = 'tu@mail.com';
```

Los textos pendientes están marcados entre corchetes en `index.html` (`[XX]`, `[TU PRECIO]`, `[Ciudad]`, respuestas del FAQ, etc.).

## Ver en local

Abrí `index.html` en el navegador, o serví la carpeta:

```
python -m http.server
```
