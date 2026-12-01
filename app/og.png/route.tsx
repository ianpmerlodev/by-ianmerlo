import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// Imagen que se ve al compartir el link (WhatsApp, Instagram, LinkedIn, X...).
// Se genera en el build como /og.png (con extensión, para que GitHub Pages la sirva como image/png).
export const dynamic = 'force-static';
const size = { width: 1200, height: 630 };

async function loadFont(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@${weight}`)).text();
    const url = css.match(/url\((https:[^)]+\.ttf)\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null; // sin red: usa la fuente por defecto
  }
}

export async function GET() {
  const [ian, semibold, bold] = await Promise.all([
    readFile(join(process.cwd(), 'lib/og/ian-hero.png')),
    loadFont(600),
    loadFont(700),
  ]);
  const ianSrc = `data:image/png;base64,${ian.toString('base64')}`;
  const fonts = [
    semibold && { name: 'Inter Tight', data: semibold, weight: 600 as const },
    bold && { name: 'Inter Tight', data: bold, weight: 700 as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 600 | 700 }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#0E0F12',
          backgroundImage: 'radial-gradient(circle at 78% 60%, rgba(47,91,255,0.35), transparent 55%)',
          fontFamily: 'Inter Tight',
          color: '#F2F1EE',
          padding: '64px 72px',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 780 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
            <div style={{ width: 16, height: 16, borderRadius: 16, background: '#2F5BFF' }} />
            by.ianmerlo
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 80, fontWeight: 600, lineHeight: 0.98, letterSpacing: -3 }}>
            <span>Webs que cargan</span>
            <span>rápido y <span style={{ color: '#5C7DFF', marginLeft: 18 }}>venden más.</span></span>
          </div>
          <div style={{ display: 'flex', fontSize: 28, color: '#A6AAB5' }}>
            Diseño web · Optimización · SEO técnico · Tiendanube
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ianSrc} width={226} height={567} style={{ position: 'absolute', right: 64, bottom: 0 }} alt="" />
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
