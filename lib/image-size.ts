import fs from 'fs';

export type ImageSize = { width: number; height: number };

// Pixel size of a JPEG or PNG, read from its header. Build time only.
export function readImageSize(file: string): ImageSize | null {
  const b = fs.readFileSync(file);

  if (b.length > 24 && b.toString('latin1', 1, 4) === 'PNG') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }

  if (b.length > 4 && b.readUInt16BE(0) === 0xffd8) {
    let i = 2;
    while (i + 9 < b.length && b[i] === 0xff) {
      const marker = b[i + 1];
      // SOF0–SOF15 hold the frame size; C4, C8 and CC share the range but are
      // other segments.
      if (
        marker >= 0xc0 &&
        marker <= 0xcf &&
        ![0xc4, 0xc8, 0xcc].includes(marker)
      ) {
        return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }

  return null;
}
