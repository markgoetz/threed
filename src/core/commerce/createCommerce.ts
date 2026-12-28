import { cellToX } from '../../lib/cellToX';
import { cellToY } from '../../lib/cellToY';
import { neighbours } from '../terrain/neighbours';
import type { Terrain } from '../terrain/Terrain';
import { TERRAIN_TYPE } from '../terrain/TERRAIN_TYPE';
import type { GenerationParams } from '../params/GenerationParams';
import { erasOf } from '../timeline/erasOf';
import { LAND_COVER } from '../timeline/LAND_COVER';
import { MATERIAL } from '../timeline/MATERIAL';
import type { Settlement } from '../timeline/Settlement';
import type { Snapshot } from '../timeline/Snapshot';
import { STRUCTURE_KIND } from '../timeline/STRUCTURE_KIND';
import type { Commerce } from './Commerce';
import { findRoadRoute } from './findRoadRoute';
import { findRoute } from './findRoute';

const DRY: readonly number[] = [TERRAIN_TYPE.plain, TERRAIN_TYPE.shore, TERRAIN_TYPE.hill];

/** Local commerce: a market in each Settlement, and roads joining markets to homes and to each other. */
export function createCommerce(
  terrain: Terrain,
  settlements: readonly Settlement[],
  params: GenerationParams,
): Commerce {
  const start = erasOf(params).find((era) => era.name === 'Commerce')?.firstStep ?? Infinity;
  const { secondMarketAt, terrainFollowing } = params.commerce;
  const { size, types } = terrain;
  const markets: number[][] = settlements.map(() => []);
  const linked = new Set<string>();
  const dry = (cell: number): boolean => DRY.includes(types[cell] ?? -1);

  /** Lays road from `from` to just beside `target`, going round Structures and over no water. */
  const connect = (state: Snapshot, from: number, target: number): void => {
    const beside = new Set(neighbours(target, size));
    const open = (cell: number): boolean => dry(cell) && !state.structure[cell];
    const route = findRoadRoute(terrain, from, (cell) => beside.has(cell), open, terrainFollowing);
    for (const cell of route ?? []) state.road[cell] = 1;
  };

  /** The nearest free Cell to `site` that is not touching it, so the middle stays for houses. */
  const place = (state: Snapshot, site: number): number | undefined => {
    const touching = new Set(neighbours(site, size));
    const free = (cell: number): boolean =>
      !state.structure[cell] && !state.road[cell] && !touching.has(cell) && cell !== site;
    return findRoute(size, site, (cell) => free(cell) && dry(cell), dry)?.at(-1);
  };

  const build = (state: Snapshot, settlement: number): number | undefined => {
    const site = settlements[settlement]?.site;
    if (site === undefined) return undefined;
    const cell = place(state, site);
    if (cell === undefined) return undefined;
    state.structure[cell] = STRUCTURE_KIND.market;
    state.material[cell] = MATERIAL.wood;
    state.landCover[cell] = LAND_COVER.open;
    markets[settlement]?.push(cell);
    // The first market is wired to its own homes; later ones to the first.
    const [first] = markets[settlement] ?? [];
    connect(state, cell, first === cell ? site : (first ?? site));
    return cell;
  };

  const advance = (state: Snapshot, step: number): void => {
    if (step < start) return;
    settlements.forEach((settlement, i) => {
      const owned = markets[i] ?? [];
      const population = state.population[i] ?? 0;
      if (population === 0) return;
      if (owned.length === 0) build(state, i);
      else if (owned.length === 1 && population >= secondMarketAt) build(state, i);
    });
    // Join each Settlement's first market to the nearest earlier one, once, as soon as both exist.
    settlements.forEach((settlement, i) => {
      const [mine] = markets[i] ?? [];
      if (mine === undefined) return;
      const nearest = settlements
        .slice(0, i)
        .map((other, j) => ({ j, away: Math.hypot(
          cellToX(other.site, size) - cellToX(settlement.site, size),
          cellToY(other.site, size) - cellToY(settlement.site, size),
        ) }))
        .filter(({ j }) => markets[j]?.length)
        .sort((a, b) => a.away - b.away)[0];
      const theirs = nearest && markets[nearest.j]?.[0];
      const key = `${i}:${nearest?.j}`;
      if (theirs === undefined || linked.has(key)) return;
      linked.add(key);
      connect(state, mine, theirs);
    });
  };

  return { advance };
}
