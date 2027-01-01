import { readFile } from 'fs/promises';
import { join } from 'path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { edgeWidth, LINE, MARGIN, PAD, shape } from '#/lib/code-shape';
import { asLook, LOOKS } from '#/lib/looks';

const latin = readFile(join(process.cwd(), 'font/DejaVuSansMono.ttf'));
const japanese = readFile(join(process.cwd(), 'font/MPLUS1Code-Regular.ttf'));

/** frame を渡すと、その枠に収まる大きさで組む（リンクカード用の 1200×630）。 */
export async function codeImage(
  code: string,
  look: string,
  frame?: { width: number; height: number },
) {
  const { lines, w, h, size: own } = shape(code);
  const size = frame
    ? Math.min(48, frame.width / (w + 2), frame.height / (h + 2))
    : own;
  const width = frame?.width ?? Math.ceil((w + MARGIN * 2) * size);
  const height = frame?.height ?? Math.ceil((h + MARGIN * 2) * size);
  const { card, ink, edge } = LOOKS[asLook(look)];

  // ImageResponse は SVG を sharp で PNG にする。ところが next start や next dev
  // では、画像の最適化が一度でも動くと sharp の SVG 読み込みが止められてしまう。
  sharp.unblock({ operation: ['VipsForeignLoadSvg'] });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#000',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: w * size,
            height: h * size,
            padding: PAD * size,
            background: card,
            color: ink,
            border: `${edgeWidth(size)}px solid ${edge}`,
            borderRadius: size * 0.35,
            fontFamily: 'latin, japanese',
            fontSize: size,
            lineHeight: LINE,
            whiteSpace: 'pre',
          }}
        >
          {lines.map((line, i) => (
            <div key={i} style={{ display: 'flex', height: LINE * size }}>
              {line || ' '}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      width,
      height,
      fonts: [
        { name: 'latin', data: await latin, weight: 400 },
        { name: 'japanese', data: await japanese, weight: 400 },
      ],
    },
  );
}
