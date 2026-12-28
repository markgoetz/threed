import { neighbours } from '../terrain/neighbours';

/**
 * The Cells to walk from `start` to the nearest Cell satisfying `isGoal`, goal included and start
 * excluded; empty if `start` is itself a goal, `undefined` if none can be reached.
 */
export function findRoute(
  size: number,
  start: number,
  isGoal: (cell: number) => boolean,
  canEnter: (cell: number) => boolean,
): number[] | undefined {
  if (isGoal(start)) return [];
  const from = new Map<number, number>([[start, start]]);
  const queue = [start];
  for (let next = 0; next < queue.length; next++) {
    const here = queue[next] ?? start;
    for (const cell of neighbours(here, size)) {
      if (from.has(cell) || !canEnter(cell)) continue;
      from.set(cell, here);
      if (isGoal(cell)) {
        const route = [cell];
        for (let back = here; back !== start; back = from.get(back) ?? start) route.push(back);
        return route.reverse();
      }
      queue.push(cell);
    }
  }
  return undefined;
}
