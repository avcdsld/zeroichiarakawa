import { readFile } from 'fs/promises';
import { join } from 'path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { asLook, LOOKS } from '#/lib/looks';

// 欧文と記号は DejaVu Sans Mono、そこにない日本語は M PLUS 1 Code で組む。
// どちらも幅が決まっているので、文字を数えるだけで画像の大きさが出る。
const HALF = 0.603;
const WIDE = [
  [0x1100, 0x115f],
  [0x2e80, 0x303e],
  [0x3041, 0xa4cf],
  [0xac00, 0xd7a3],
  [0xf900, 0xfaff],
  [0xfe30, 0xfe6f],
  [0xff01, 0xff60],
  [0xffe0, 0xffe6],
  [0x1f300, 0x1faff],
  [0x20000, 0x3fffd],
];
const measure = (line: string) =>
  Array.from(line).reduce((n, char) => {
    const c = char.codePointAt(0)!;
    return n + (WIDE.some(([from, to]) => from <= c && c <= to) ? 1 : HALF);
  }, 0);

const latin = readFile(join(process.cwd(), 'font/DejaVuSansMono.ttf'));
const japanese = readFile(join(process.cwd(), 'font/MPLUS1Code-Regular.ttf'));

const LINE = 1.6;
const PAD = 1.6; // 札の内側の余白（文字の大きさに対する比）
const MARGIN = 3.2; // 札の外側の黒

/** frame を渡すと、その枠に収まる大きさで組む（リンクカード用の 1200×630）。 */
export async function codeImage(
  code: string,
  look: string,
  frame?: { width: number; height: number },
) {
  const text = code.replace(/\t/g, '    ').replace(/\s+$/, '');
  const lines = text.split('\n');
  const w = Math.max(...lines.map(measure)) + PAD * 2 + 0.2;
  const h = lines.length * LINE + PAD * 2;

  const size = frame
    ? Math.min(48, frame.width / (w + 2), frame.height / (h + 2))
    : Math.max(16, Math.min(40, 2000 / (w + MARGIN * 2)));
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
            border: `${Math.max(2, size / 14)}px solid ${edge}`,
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
