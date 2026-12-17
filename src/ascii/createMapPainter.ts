import { drawGlyphs } from './drawGlyphs';
import type { GlyphKey } from './GlyphKey';
import type { Viewport } from './Viewport';

/** Longest side, in device pixels, of a whole map worth keeping in memory. */
const MAX_CACHED = 4096;

/**
 * Returns a function that paints the map onto `context`, `width` × `height` CSS pixels. While the
 * whole map is small enough it is drawn once per zoom level and copied, so panning is immediate;
 * zoomed further in, few enough Cells are visible to draw them directly.
 */
export function createMapPainter(
  context: CanvasRenderingContext2D,
  size: number,
): (grid: GlyphKey[], viewport: Viewport, width: number, height: number) => void {
  const cache = document.createElement('canvas');
  const cacheContext = cache.getContext('2d');
  let drawn: { grid: GlyphKey[]; cell: number; ratio: number } | undefined;

  return (grid, viewport, width, height) => {
    const { x, y, cell } = viewport;
    const ratio = window.devicePixelRatio;
    const side = size * cell;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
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
