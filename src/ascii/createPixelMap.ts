import { cellToX } from '../lib/cellToX';
import { cellToY } from '../lib/cellToY';
import type { GlyphKey } from './GlyphKey';
import { meanColor } from './meanColor';

/**
 * The map as an image with one pixel per Cell, for scales too small to read a glyph. Each pixel
 * takes the average colour of the glyph Cell of `cell` pixels that replaces it on zooming in.
 */
export function createPixelMap(grid: GlyphKey[], size: number, cell: number): HTMLCanvasElement {
  const image = document.createElement('canvas');
  image.width = image.height = size;
  const context = image.getContext('2d');
  if (!context) return image;
  const colors = new Map([...new Set(grid)].map((key) => [key, meanColor(key, cell)]));
  grid.forEach((key, index) => {
    context.fillStyle = colors.get(key) ?? 'transparent';
    context.fillRect(cellToX(index, size), cellToY(index, size), 1, 1);
  });
  return image;
}
