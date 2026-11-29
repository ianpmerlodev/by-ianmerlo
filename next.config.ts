import type { NextConfig } from 'next';

// En GitHub Pages el sitio vive en /by-ianmerlo. El workflow define NEXT_PUBLIC_BASE_PATH.
// En local (o en Vercel / dominio propio) queda vacío.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
