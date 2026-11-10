/** WCAG 2.x relative luminance of a `#rgb` or `#rrggbb` color. */
export function relativeLuminance(hex: string): number {
  const value = hex.replace('#', '');
  const full =
    value.length === 3 ? [...value].map((char) => char + char).join('') : value;

  if (!/^[0-9a-f]{6}$/i.test(full)) {
    throw new Error(`Invalid hex color: ${hex}`);
  }

  const [r, g, b] = [0, 2, 4].map((offset) => {
    const channel = parseInt(full.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Minimum contrast for a brand-colored icon (WCAG non-text contrast). */
export const MIN_ICON_CONTRAST = 3;

/**
 * `--card` per theme; must match `globals.css` (enforced by a unit test).
 * Duplicated here because icon colors are decided at build time.
 */
export const CARD_BACKGROUNDS = {
  light: '#ffffff',
  dark: '#18181b',
} as const;

export type BrandColors = Partial<
  Record<keyof typeof CARD_BACKGROUNDS, string>
>;

/**
 * Brand color per theme, only where it reaches `MIN_ICON_CONTRAST` on the card
 * background; a missing theme means the icon stays monochrome there.
 */
export function brandColors(hex: string): BrandColors {
  const color = hex.startsWith('#') ? hex : `#${hex}`;
  const result: BrandColors = {};

  for (const [theme, background] of Object.entries(CARD_BACKGROUNDS) as [
    keyof typeof CARD_BACKGROUNDS,
    string,
  ][]) {
    if (contrastRatio(color, background) >= MIN_ICON_CONTRAST) {
      result[theme] = color;
    }
  }

  return result;
}

/** WCAG 2.x contrast ratio between two hex colors (1–21). */
export function contrastRatio(a: string, b: string): number {
  const [lighter, darker] = [relativeLuminance(a), relativeLuminance(b)].sort(
    (x, y) => y - x,
  );
  return (lighter + 0.05) / (darker + 0.05);
}
