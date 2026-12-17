import { describe, expect, it } from 'vitest';

/** WCAG 2.x contrast ratio for two sRGB hex colors. */
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
const ratio = (a: string, b: string) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1! + 0.05) / (l2! + 0.05);
};

const ivory = '#F8F5EE';
const paper = '#FDFBF7';
const washiDeep = '#F1EBDF';

describe('palette contrast (WCAG 2.2 AA)', () => {
  it.each([
    ['sumi body text on ivory', '#252D29', ivory, 4.5],
    ['muted text on ivory', '#4F5753', ivory, 4.5],
    ['muted text on deep washi', '#4F5753', washiDeep, 4.5],
    ['rose links on ivory', '#8E4B5D', ivory, 4.5],
    ['rose links on paper', '#8E4B5D', paper, 4.5],
    ['white on rose buttons', '#FFFFFF', '#8E4B5D', 4.5],
    ['white on deep rose hover', '#FFFFFF', '#733A4A', 4.5],
    ['cedar eyebrows on ivory', '#59463C', ivory, 4.5],
    ['cedar on deep washi', '#59463C', washiDeep, 4.5],
    ['sage ink on ivory', '#5A6B59', ivory, 4.5],
    ['ivory on sumi (couples section)', ivory, '#252D29', 4.5],
    ['blossom eyebrow on sumi', '#F4DEE2', '#252D29', 4.5],
    ['error text on ivory', '#A1302F', ivory, 4.5],
    ['success text on success bg', '#3D6B43', '#EBF3EA', 4.5],
    ['input borders (non-text, 3:1)', '#8A7B70', ivory, 3],
    ['focus ring (non-text, 3:1)', '#2F5F8A', ivory, 3],
  ])('%s', (_label, fg, bg, min) => {
    expect(ratio(fg, bg)).toBeGreaterThanOrEqual(min);
  });

  it('documents that decorative sage and sakura are not used for text', () => {
    expect(ratio('#7D907C', ivory)).toBeLessThan(4.5);
    expect(ratio('#DCA5AF', ivory)).toBeLessThan(3);
  });
});
