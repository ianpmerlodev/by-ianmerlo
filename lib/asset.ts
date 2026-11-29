// Prefija las rutas de /public con el basePath (necesario en GitHub Pages: /by-ianmerlo).
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const asset = (path: string) => `${base}${path}`;
