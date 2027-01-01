// コードの札の寸法。画像（lib/code-image.tsx）も文字（ui/code-card.tsx）も、ここから組む。
// 欧文と記号は DejaVu Sans Mono、そこにない日本語は M PLUS 1 Code で、どちらも幅が
// 決まっているので、文字を数えるだけで大きさが出る。長さの単位は文字の大きさ（em）。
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

export const LINE = 1.6;
export const PAD = 1.6; // 札の内側の余白
export const MARGIN = 3.2; // 札の外側の黒

export function shape(code: string) {
  const lines = code.replace(/\t/g, '    ').replace(/\s+$/, '').split('\n');
  const w = Math.max(...lines.map(measure)) + PAD * 2 + 0.2;
  const h = lines.length * LINE + PAD * 2;
  const size = Math.max(16, Math.min(40, 2000 / (w + MARGIN * 2)));
  return { lines, w, h, size };
}

/** 札のふちの太さ。size は文字の大きさ（px）。 */
export const edgeWidth = (size: number) => Math.max(2, size / 14);
