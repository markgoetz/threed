import { GLYPHS } from './GLYPHS';
import type { GlyphKey } from './GlyphKey';

/** Replaces the contents of `list` with one entry per key, then the camera marker's. */
export function renderLegend(list: HTMLElement, keys: GlyphKey[]): void {
  const glyphs = [...keys.map((key) => GLYPHS[key]), { char: '▲', color: '#ff3b30', label: 'camera' }];
  list.replaceChildren(
    ...glyphs.map(({ char, color, label }) => {
      const item = document.createElement('li');
      const symbol = document.createElement('b');
      symbol.className = 'ascii__legend-symbol';
      symbol.textContent = char;
      symbol.style.setProperty('--swatch', color);
      item.append(symbol, label);
      return item;
    }),
  );
}
