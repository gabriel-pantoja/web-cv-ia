import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { colors } from '@/components/three/colors';
import { siteLocales } from '@/content/locales';
import { ogImageFile, ogImageSize } from '@/lib/buildMetadata';

// Imagem de prévia do link, uma por idioma, gerada no build.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return siteLocales.map(({ segment }) => ({ file: ogImageFile(segment) }));
}

export async function GET(_: Request, { params }: RouteContext<'/og/[file]'>) {
  const { file } = await params;
  const { hero } = siteLocales.find(({ segment }) => ogImageFile(segment) === file)!.resume;
  const photo = await readFile(join(process.cwd(), 'src/app/og/[file]/foto.png'), 'base64');

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 80,
        background: colors.background,
        color: colors.foreground,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 660 }}>
        <div style={{ fontSize: 72 }}>{hero.name}</div>
        {/* Uma linha por parte do cargo, para não quebrar no meio de uma palavra. */}
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 20 }}>
          {hero.role.split(' · ').map((part) => (
            <div key={part} style={{ fontSize: 30, color: colors.primary }}>
              {part}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, fontSize: 30 }}>{hero.tagline}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- o next/image não existe aqui. */}
      <img
        src={`data:image/png;base64,${photo}`}
        alt=""
        width={320}
        height={320}
        style={{ borderRadius: 24 }}
      />
    </div>,
    ogImageSize,
  );
}
