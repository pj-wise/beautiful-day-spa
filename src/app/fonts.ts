import { Cormorant_Garamond, Manrope, Noto_Sans_SC, Noto_Serif_SC } from 'next/font/google';

export const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-manrope',
  display: 'swap',
});

// CJK families are large; Google serves them in unicode-range slices, so browsers only download
// the glyphs a page actually uses. Not preloaded — only Simplified Chinese pages use them.
export const notoSerifSC = Noto_Serif_SC({
  weight: ['500', '600'],
  variable: '--font-noto-serif-sc',
  display: 'swap',
  preload: false,
});

export const notoSansSC = Noto_Sans_SC({
  weight: ['400', '500', '600'],
  variable: '--font-noto-sans-sc',
  display: 'swap',
  preload: false,
});
