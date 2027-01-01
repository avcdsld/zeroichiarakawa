import { M_PLUS_1_Code } from 'next/font/google';
import localFont from 'next/font/local';

// コードの画像（lib/code-image.tsx）と同じ二つの書体を、文字で見せるページでも使う。
const latin = localFont({
  src: './DejaVuSansMono.woff2',
  display: 'swap',
  adjustFontFallback: false,
  preload: false,
});
const japanese = M_PLUS_1_Code({
  weight: ['400'],
  subsets: ['latin'],
  preload: false,
  display: 'swap',
  adjustFontFallback: false,
});

export const codeFont = `${latin.style.fontFamily}, ${japanese.style.fontFamily}, monospace`;
