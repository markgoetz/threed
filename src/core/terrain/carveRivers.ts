import type { GenerationParams } from '../params/GenerationParams';
import { cellCorners } from './cellCorners';
import { createMinQueue } from './createMinQueue';
import type { Hydrology } from './Hydrology';
import { neighbours } from './neighbours';

/**
 * Finds the sea and routes rivers to it by priority flood: working inland from the sea, lowest
 * first, gives every Cell a downstream neighbour, so no river can get stuck in a hollow.
 */
export function carveRivers(
  elevation: Float32Array,
  size: number,
  { catchment }: GenerationParams['rivers'],
): Hydrology {
  const count = size * size;
  const height = Float32Array.from({ length: count }, (_, cell) =>
    cellCorners(cell, size).reduce((sum, c) => sum + (elevation[c] ?? 0) / 4, 0),
  );

  // Only low ground connected to the map edge is sea; inland hollows stay land.
  const sea = new Uint8Array(count);
  const coast: number[] = [];
  const flood = (cell: number): void => {
    if (sea[cell] || (height[cell] ?? 0) > 0) return;
    sea[cell] = 1;
    coast.push(cell);
  };
  for (let i = 0; i < size; i++) [i, count - 1 - i, i * size, i * size + size - 1].forEach(flood);
  for (let i = 0; i < coast.length; i++) neighbours(coast[i] ?? 0, size).forEach(flood);

  // `level` is how high water would have to stand to drain from a Cell: it orders the flood.
  const level = new Float32Array(count);
  const downstream = new Int32Array(count).fill(-1);
  const seen = sea.slice();
  const queue = createMinQueue();
  for (const cell of coast) queue.push(cell, 0);
  const order: number[] = [];
  for (let cell = queue.pop(); cell !== undefined; cell = queue.pop()) {
    order.push(cell);
    for (const next of neighbours(cell, size)) {
      if (seen[next]) continue;
      seen[next] = 1;
      downstream[next] = cell;
      level[next] = Math.max(height[next] ?? 0, level[cell] ?? 0);
      queue.push(next, level[next] ?? 0);
    }
  }

  const drained = new Uint32Array(count).fill(1);
  const river = new Uint8Array(count);
  for (let i = order.length - 1; i >= 0; i--) {
    const cell = order[i] ?? 0;
    const to = downstream[cell] ?? -1;
    if (to < 0) continue;
    drained[to] = (drained[to] ?? 0) + (drained[cell] ?? 0);
    if ((drained[cell] ?? 0) >= catchment) river[cell] = 1;
  }

  // Water must not rise downstream. Cutting through a hollow's rim leaves a gorge, where raising
  // the hollow would leave the river standing on an embankment.
  const surface = height.slice();
  for (let i = order.length - 1; i >= 0; i--) {
    const cell = order[i] ?? 0;
    const to = downstream[cell] ?? -1;
    if (!river[cell] || to < 0) continue;
    surface[to] = Math.max(0, Math.min(surface[to] ?? 0, surface[cell] ?? 0));
  }

  const channel = new Float32Array(elevation.length).fill(Infinity);
  for (let cell = 0; cell < count; cell++) {
    if (!river[cell]) continue;
    for (const c of cellCorners(cell, size)) {
      channel[c] = Math.min(channel[c] ?? 0, Math.max(0, surface[cell] ?? 0));
    }
  }
  const heights = elevation.map((h, c) => ((channel[c] ?? 0) < Infinity ? (channel[c] ?? 0) : h));
  // River mouths meet the sea at sea level.
  for (const cell of coast) {
    for (const c of cellCorners(cell, size)) {
      if ((channel[c] ?? 0) < Infinity) heights[c] = Math.min(elevation[c] ?? 0, 0);
    }
  }

  return { heights, sea, river };
}
