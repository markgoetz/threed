import { createPixelMap } from './createPixelMap';
import { drawGlyphs } from './drawGlyphs';
import type { GlyphKey } from './GlyphKey';
import type { Viewport } from './Viewport';

/** Longest side, in device pixels, of a whole map worth keeping in memory. */
const MAX_CACHED = 4096;
/** Below this many CSS pixels a Cell, glyphs cannot be read, so Cells are drawn as flat colour. */
const MIN_GLYPH_CELL = 10;

/**
 * Returns a function that paints the map onto `context`, `width` × `height` CSS pixels. Zoomed far
 * out it scales a flat-colour image, so zooming is immediate. Closer in it draws glyphs: once per
 * zoom level while the whole map is small enough to keep, so panning is immediate, and beyond that
 * only the visible Cells.
 */
export function createMapPainter(
  context: CanvasRenderingContext2D,
  size: number,
): (grid: GlyphKey[], viewport: Viewport, width: number, height: number) => void {
  const cache = document.createElement('canvas');
  const cacheContext = cache.getContext('2d');
  let pixels: { grid: GlyphKey[]; image: HTMLCanvasElement } | undefined;
  let drawn: { grid: GlyphKey[]; cell: number; ratio: number } | undefined;

  return (grid, viewport, width, height) => {
    const { x, y, cell } = viewport;
    const ratio = window.devicePixelRatio;
    const side = size * cell;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (cell < MIN_GLYPH_CELL) {
      if (pixels?.grid !== grid) pixels = { grid, image: createPixelMap(grid, size) };
      context.clearRect(0, 0, width, height);
      context.imageSmoothingEnabled = false;
      context.drawImage(pixels.image, x, y, side, side);
      return;
    }
    if (!cacheContext || side * ratio > MAX_CACHED) {
      drawGlyphs(context, grid, size, viewport, width, height);
      return;
    }
    if (drawn?.grid !== grid || drawn.cell !== cell || drawn.ratio !== ratio) {
      cache.width = cache.height = Math.ceil(side * ratio);
      cacheContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawGlyphs(cacheContext, grid, size, { x: 0, y: 0, cell }, side, side);
      drawn = { grid, cell, ratio };
    }
    context.clearRect(0, 0, width, height);
    context.drawImage(cache, x, y, cache.width / ratio, cache.height / ratio);
  };
}
