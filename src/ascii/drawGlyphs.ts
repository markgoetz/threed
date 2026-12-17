import { GLYPHS } from './GLYPHS';
import type { GlyphKey } from './GlyphKey';
import type { Viewport } from './Viewport';

/** Strength of the colour behind each glyph, so the map still reads when glyphs are tiny. */
const TINT = 0.3;

/** Draws the Cells of a `size`-wide grid that fall within `width` × `height` pixels. */
export function drawGlyphs(
  context: CanvasRenderingContext2D,
  grid: GlyphKey[],
  size: number,
  { x, y, cell }: Viewport,
  width: number,
  height: number,
): void {
  context.clearRect(0, 0, width, height);
  context.font = `bold ${cell}px monospace`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';

  const lastColumn = Math.min(size, Math.ceil((width - x) / cell));
  const lastRow = Math.min(size, Math.ceil((height - y) / cell));
  for (let row = Math.max(0, Math.floor(-y / cell)); row < lastRow; row++) {
    for (let column = Math.max(0, Math.floor(-x / cell)); column < lastColumn; column++) {
      const key = grid[row * size + column];
      if (!key) continue;
      const { char, color, tint = TINT } = GLYPHS[key];
      context.fillStyle = color;
      context.globalAlpha = tint;
      // Snapped to whole pixels: translucent neighbours would otherwise leave seams or overlaps.
      const left = Math.round(x + column * cell);
      const top = Math.round(y + row * cell);
      const right = Math.round(x + (column + 1) * cell);
      const bottom = Math.round(y + (row + 1) * cell);
      context.fillRect(left, top, right - left, bottom - top);
      context.globalAlpha = 1;
      context.fillText(char, x + (column + 0.5) * cell, y + (row + 0.5) * cell);
    }
  }
}
