import { createPixelMap } from './createPixelMap';
import { drawGlyphs } from './drawGlyphs';
import type { GlyphKey } from './GlyphKey';
import type { Viewport } from './Viewport';

/** Below this many CSS pixels a Cell, glyphs cannot be read, so Cells are drawn as flat colour. */
const MIN_GLYPH_CELL = 10;

/**
 * Returns a function that paints the map onto `context`, `width` × `height` CSS pixels. Zoomed out
 * it scales a flat-colour image; closer in it draws the glyphs of the visible Cells.
 */
export function createMapPainter(
  context: CanvasRenderingContext2D,
  size: number,
): (grid: GlyphKey[], viewport: Viewport, width: number, height: number) => void {
  let pixels: { grid: GlyphKey[]; image: HTMLCanvasElement } | undefined;

  return (grid, viewport, width, height) => {
    const { x, y, cell } = viewport;
    const ratio = window.devicePixelRatio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (cell >= MIN_GLYPH_CELL) {
      drawGlyphs(context, grid, size, viewport, width, height);
      return;
    }
    if (pixels?.grid !== grid) pixels = { grid, image: createPixelMap(grid, size, MIN_GLYPH_CELL) };
    context.clearRect(0, 0, width, height);
    context.imageSmoothingEnabled = false;
    context.drawImage(pixels.image, x, y, size * cell, size * cell);
  };
}
