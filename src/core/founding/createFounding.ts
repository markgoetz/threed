import { createRng } from '../random/createRng';
import { hashSeed } from '../random/hashSeed';
import type { Terrain } from '../terrain/Terrain';
import { cellToX } from '../terrain/cellToX';
import { cellToY } from '../terrain/cellToY';
import { TERRAIN_TYPE } from '../terrain/TERRAIN_TYPE';
import { LAND_COVER } from '../timeline/LAND_COVER';
import { MATERIAL } from '../timeline/MATERIAL';
import type { Snapshot } from '../timeline/Snapshot';
import { STRUCTURE_KIND } from '../timeline/STRUCTURE_KIND';
import { findSites } from './findSites';
import type { Founding } from './Founding';
import { landAround } from './landAround';
import { walkableFrom } from './walkableFrom';

const { plain, shore, hill } = TERRAIN_TYPE;
/** Snapshot steps between one Settlement's arrival and the next. */
const STEPS_BETWEEN_ARRIVALS = 8;
const SETTLERS = 12;
/** Growth per step while a Settlement is small; it slows to nothing at `FULL_SIZE`. */
const GROWTH = 0.1;
const FULL_SIZE = 1200;
const PEOPLE_PER_HOUSE = 5;
const PEOPLE_PER_FARM = 16;
/** Farms cluster around a point this far from the site, so the middle stays free for houses. */
const FARMS_OFFSET = 8;

/** The first arrival of people, and the residences and agriculture that follow. */
export function createFounding(seed: string, terrain: Terrain): Founding {
  const rng = createRng(hashSeed(`${seed}:founding`));
  const settlements = findSites(terrain, rng).map((site) => ({ site }));
  const plots = settlements.map(({ site }) => {
    const x = cellToX(site, terrain.size);
    const y = cellToY(site, terrain.size);
    // One side of the Settlement is farmed, rather than a ring all the way round it.
    const walkable = walkableFrom(terrain, site);
    const angle = rng() * 2 * Math.PI;
    const fields = { x: x + Math.cos(angle) * FARMS_OFFSET, y: y + Math.sin(angle) * FARMS_OFFSET };
    return {
      houses: landAround(terrain, { x, y }, { from: 0, to: 30, allowed: [plain, shore, hill] }, rng, walkable),
      farms: landAround(terrain, fields, { from: 0, to: 40, allowed: [plain, shore] }, rng, walkable),
      built: { houses: 0, farms: 0 },
      next: { houses: 0, farms: 0 },
    };
  });

  /** Builds until the Settlement has `wanted` of a kind, or has no land left for it. */
  const build = (state: Snapshot, index: number, use: 'houses' | 'farms', wanted: number): void => {
    const plot = plots[index];
    if (!plot) return;
    while (plot.built[use] < wanted) {
      const cell = plot[use][plot.next[use]++];
      if (cell === undefined) return;
      if (state.structure[cell] !== STRUCTURE_KIND.none) continue;
      state.structure[cell] = use === 'houses' ? STRUCTURE_KIND.house : STRUCTURE_KIND.farm;
      state.material[cell] = MATERIAL.wood;
      state.landCover[cell] = LAND_COVER.open;
      plot.built[use]++;
    }
  };

  const advance = (state: Snapshot, step: number): void => {
    plots.forEach((plot, i) => {
      const arrival = 1 + i * STEPS_BETWEEN_ARRIVALS;
      if (step < arrival) return;
      const before = state.population[i] ?? 0;
      const growth = Math.round(before * GROWTH * rng() * 2 * Math.max(0, 1 - before / FULL_SIZE));
      const wanted = step === arrival ? SETTLERS : before + growth;
      build(state, i, 'houses', Math.ceil(wanted / PEOPLE_PER_HOUSE));
      // Nobody is born or arrives without a roof to go under.
      const population = Math.max(before, Math.min(wanted, plot.built.houses * PEOPLE_PER_HOUSE));
      state.population[i] = population;
      build(state, i, 'farms', Math.ceil(population / PEOPLE_PER_FARM));
    });
  };

  return { settlements, advance };
}
