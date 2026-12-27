import { ImageResponse } from 'next/og';
import { readFile } from 'fs/promises';
import path from 'path';
import { logoEnd, logoPath } from 'app/lib/logo';

export const ogSize = { width: 1200, height: 630 };

export async function renderOgImage(title: string) {
  const font = await readFile(path.join(process.cwd(), 'app/fonts/familjen-grotesk-600.ttf'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#14594a',
          color: '#f4f6f3',
          fontFamily: 'Familjen Grotesk',
        }}
      >
        <div style={{ display: 'flex', fontSize: title.length > 60 ? 66 : 80, lineHeight: 1.08, letterSpacing: -2 }}>
          {title}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <svg width="67" height="56" viewBox="2 6 60 50" fill="none">
              <path d={logoPath} stroke="#a9d3c5" strokeWidth="5.5" strokeLinecap="round" />
              <circle {...logoEnd} r="6.5" fill="#a9d3c5" />
            </svg>
            Enol Casielles
          </div>
          <div style={{ display: 'flex', color: '#a9d3c5' }}>enolcasielles.com</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: 'Familjen Grotesk', data: font, weight: 600 }] },
  );
}
