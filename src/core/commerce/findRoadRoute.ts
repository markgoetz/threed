import { cellCorners } from '../terrain/cellCorners';
import { createMinQueue } from '../terrain/createMinQueue';
import { neighbours } from '../terrain/neighbours';
import type { Terrain } from '../terrain/Terrain';
import { findRoute } from './findRoute';

/** What a corner costs, in Cells of road, when roads run fully straight. */
const TURN_COST = 8;
/** What a squared unit of height costs, in Cells of road, when roads fully follow the terrain. */
const SLOPE_COST = 60;

/**
 * Like `findRoute`, but picks the cheapest way there instead of the fewest Cells. `terrainFollowing`
 * runs from 0, long straight runs and right angles, to 1, winding over whatever ground is gentlest.
 */
export function findRoadRoute(
  terrain: Terrain,
  start: number,
  isGoal: (cell: number) => boolean,
  canEnter: (cell: number) => boolean,
  terrainFollowing: number,
): number[] | undefined {
  const { size, heights } = terrain;
  // Settles the unreachable cheaply: the search below would cover the whole map to learn the same.
  const shortest = findRoute(size, start, isGoal, canEnter);
  if (!shortest?.length) return shortest;

  const turnCost = TURN_COST * (1 - terrainFollowing);
  const slopeCost = SLOPE_COST * terrainFollowing;
  const corners = (cell: number): number[] => cellCorners(cell, size).map((corner) => heights[corner] ?? 0);
  const middle = (cell: number): number => corners(cell).reduce((sum, height) => sum + height, 0) / 4;
  const climb = (from: number, to: number): number => {
    const around = corners(to);
    return (middle(to) - middle(from)) ** 2 + (Math.max(...around) - Math.min(...around)) ** 2;
  };

  // A state is a Cell and the way it was entered, since the cost of the next step depends on both.
  const HEADINGS = [-1, 1, -size, size];
  const WAYS = HEADINGS.length + 1;
  const origin = start * WAYS + HEADINGS.length;
  const cost = new Map<number, number>([[origin, 0]]);
  const from = new Map<number, number>();
  const done = new Set<number>();
  const queue = createMinQueue();
  queue.push(origin, 0);

  for (let state = queue.pop(); state !== undefined; state = queue.pop()) {
    if (done.has(state)) continue;
    done.add(state);
    const here = Math.floor(state / WAYS);
    if (isGoal(here)) {
      const route: number[] = [];
      for (let back = state; back !== origin; back = from.get(back) ?? origin) route.push(Math.floor(back / WAYS));
      return route.reverse();
    }
    const arrived = state % WAYS;
    for (const cell of neighbours(here, size)) {
      if (!canEnter(cell)) continue;
      const heading = HEADINGS.indexOf(cell - here);
      const turn = arrived === HEADINGS.length || arrived === heading ? 0 : turnCost;
      const next = cell * WAYS + heading;
      const total = (cost.get(state) ?? 0) + 1 + turn + slopeCost * climb(here, cell);
      if (total >= (cost.get(next) ?? Infinity)) continue;
      cost.set(next, total);
      from.set(next, state);
      queue.push(next, total);
    }
  }
  return undefined;
}
