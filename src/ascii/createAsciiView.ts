import './ascii.css';
import type { Terrain } from '../core/terrain/Terrain';
import type { Snapshot } from '../core/timeline/Snapshot';
import { createGlyphGrid } from './createGlyphGrid';
import { createMapPainter } from './createMapPainter';
import type { GlyphKey } from './GlyphKey';
import { legendKeys } from './legendKeys';
import { renderLegend } from './renderLegend';
import type { Viewport } from './Viewport';
import { zoomAt } from './zoomAt';

/** Zoom per pixel of wheel travel, as an exponent. */
const WHEEL_RATE = 0.0015;
/** Where an off-screen camera marker is pinned, in pixels from the edge: clear of the help text. */
const MARGIN = 40;

/**
 * A top-down glyph map of `size`×`size` Cells filling `root`, with its legend in `legendRoot`:
 * drag to pan, wheel to zoom. `show` draws a Snapshot;
 * `placeCamera` takes a position in Cells from the north-west corner and a heading in radians
 * clockwise from north. Call `resize` after `root` becomes visible or changes size.
 */
export function createAsciiView(
  root: HTMLElement,
  legendRoot: HTMLElement,
  size: number,
): {
  show: (terrain: Terrain, snapshot: Snapshot) => void;
  placeCamera: (column: number, row: number, heading: number) => void;
  resize: () => void;
} {
  root.classList.add('ascii');
  const canvas = document.createElement('canvas');
  canvas.className = 'ascii__canvas';
  const marker = document.createElement('div');
  marker.className = 'ascii__marker';
  marker.textContent = '▲';
  const legend = document.createElement('ul');
  legend.className = 'ascii__legend';
  root.append(canvas, marker);
  legendRoot.append(legend);
  const context = canvas.getContext('2d');
  if (!context) throw new Error('the ASCII view needs a 2D canvas');

  const paint = createMapPainter(context, size);

  let grid: GlyphKey[] = [];
  let viewport: Viewport | undefined;
  let camera = { column: 0, row: 0, heading: 0 };
  let pending = false;

  const moveMarker = (): void => {
    if (!viewport) return;
    const x = viewport.x + camera.column * viewport.cell;
    const y = viewport.y + camera.row * viewport.cell;
    // A camera outside the window is pinned, faded, to the nearest edge rather than lost.
    const left = Math.min(root.clientWidth - MARGIN, Math.max(MARGIN, x));
    const top = Math.min(root.clientHeight - MARGIN, Math.max(MARGIN, y));
    marker.classList.toggle('ascii__marker--pinned', left !== x || top !== y);
    marker.style.setProperty('--x', `${left}px`);
    marker.style.setProperty('--y', `${top}px`);
    marker.style.setProperty('--heading', `${camera.heading}rad`);
  };

  // Many pointer events can arrive per frame, and drawing is slow enough to do only once.
  const redraw = (): void => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      if (!viewport) return;
      paint(grid, viewport, root.clientWidth, root.clientHeight);
      moveMarker();
    });
  };

  const resize = (): void => {
    const { clientWidth: width, clientHeight: height } = root;
    if (!width || !height) return;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    // The first time there is a size to work with, fit the whole map and centre it.
    const cell = Math.min(width, height) / size;
    viewport ??= {
      x: (width - cell * size) / 2,
      y: (height - cell * size) / 2,
      cell,
    };
    redraw();
  };

  canvas.addEventListener('pointerdown', (e) => canvas.setPointerCapture(e.pointerId));
  canvas.addEventListener('pointermove', (e) => {
    if (!viewport || !canvas.hasPointerCapture(e.pointerId)) return;
    viewport = { ...viewport, x: viewport.x + e.movementX, y: viewport.y + e.movementY };
    redraw();
  });
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (!viewport) return;
      viewport = zoomAt(viewport, Math.exp(-e.deltaY * WHEEL_RATE), e.offsetX, e.offsetY);
      redraw();
    },
    { passive: false },
  );

  return {
    show: (terrain, snapshot) => {
      grid = createGlyphGrid(terrain, snapshot);
      renderLegend(legend, legendKeys(terrain, grid));
      redraw();
    },
    placeCamera: (column, row, heading) => {
      camera = { column, row, heading };
      moveMarker();
    },
    resize,
  };
}
