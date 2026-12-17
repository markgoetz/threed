import { GLYPHS } from './GLYPHS';
import type { GlyphKey } from './GlyphKey';

/** Strength of each colour: stronger than the tint behind a glyph, as there is no glyph on top. */
const STRENGTH = 0.65;

/** The map as an image with one pixel per Cell, for scales too small to read a glyph. */
export function createPixelMap(grid: GlyphKey[], size: number): HTMLCanvasElement {
  const image = document.createElement('canvas');
  image.width = image.height = size;
  const context = image.getContext('2d');
  if (!context) return image;
  context.globalAlpha = STRENGTH;
  grid.forEach((key, cell) => {
    context.fillStyle = GLYPHS[key].color;
    context.fillRect(cell % size, Math.floor(cell / size), 1, 1);
  });
  return image;
}
