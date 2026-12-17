import { drawGlyphs } from './drawGlyphs';
import type { GlyphKey } from './GlyphKey';

/**
 * The colour a glyph Cell of `cell` pixels averages to: glyph and background, each weighted by how
 * much of the Cell it covers. Measured from a drawn Cell, so it follows the glyph view's styling.
 */
export function meanColor(key: GlyphKey, cell: number): string {
  const ratio = window.devicePixelRatio;
  const sample = document.createElement('canvas');
  sample.width = sample.height = Math.round(cell * ratio);
  const context = sample.getContext('2d', { willReadFrequently: true });
  if (!context) return 'transparent';
  context.scale(ratio, ratio);
  drawGlyphs(context, [key], 1, { x: 0, y: 0, cell }, cell, cell);

  const { data } = context.getImageData(0, 0, sample.width, sample.height);
  let red = 0;
  let green = 0;
  let blue = 0;
  let alpha = 0;
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3] ?? 0;
    red += (data[i] ?? 0) * a;
    green += (data[i + 1] ?? 0) * a;
    blue += (data[i + 2] ?? 0) * a;
    alpha += a;
  }
  if (!alpha) return 'transparent';
  const opacity = alpha / ((data.length / 4) * 255);
  return `rgb(${red / alpha} ${green / alpha} ${blue / alpha} / ${opacity})`;
}
