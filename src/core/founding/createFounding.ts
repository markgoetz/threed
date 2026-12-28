import type { GenerationParams } from '../params/GenerationParams';
import { createRng } from '../random/createRng';
import { hashSeed } from '../random/hashSeed';
import type { Terrain } from '../terrain/Terrain';
import { cellToX } from '../../lib/cellToX';
import { cellToY } from '../../lib/cellToY';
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

/** The first arrival of people, and the residences and agriculture that follow. */
export function createFounding(
  seed: string,
  terrain: Terrain,
  { sites, growth: pace, layout }: GenerationParams,
): Founding {
  const rng = createRng(hashSeed(`${seed}:founding`));
  const settlements = findSites(terrain, rng, sites).map((site) => ({ site }));
  const plots = settlements.map(({ site }) => {
    const x = cellToX(site, terrain.size);
    const y = cellToY(site, terrain.size);
    // One side of the Settlement is farmed, rather than a ring all the way round it.
    const walkable = walkableFrom(terrain, site);
    const angle = rng() * 2 * Math.PI;
    const { houseReach, farmReach } = layout;
    const fields = { x: x + Math.cos(angle) * layout.farmsOffset, y: y + Math.sin(angle) * layout.farmsOffset };
    return {
      houses: landAround(terrain, { x, y }, { from: 0, to: houseReach, allowed: [plain, shore, hill] }, rng, walkable, layout),
      farms: landAround(terrain, fields, { from: 0, to: farmReach, allowed: [plain, shore] }, rng, walkable, layout),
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
      if (state.structure[cell] !== STRUCTURE_KIND.none || state.road[cell]) continue;
      state.structure[cell] = use === 'houses' ? STRUCTURE_KIND.house : STRUCTURE_KIND.farm;
      state.material[cell] = MATERIAL.wood;
      state.landCover[cell] = LAND_COVER.open;
      plot.built[use]++;
    }
  };

  const advance = (state: Snapshot, step: number): void => {
    plots.forEach((plot, i) => {
      const arrival = 1 + i * pace.stepsBetweenArrivals;
      if (step < arrival) return;
      const before = state.population[i] ?? 0;
      const growth = Math.round(before * pace.rate * rng() * 2 * Math.max(0, 1 - before / pace.fullSize));
      const wanted = step === arrival ? pace.settlers : before + growth;
      build(state, i, 'houses', Math.ceil(wanted / pace.peoplePerHouse));
      // Nobody is born or arrives without a roof to go under.
      const population = Math.max(before, Math.min(wanted, plot.built.houses * pace.peoplePerHouse));
      state.population[i] = population;
      build(state, i, 'farms', Math.ceil(population / pace.peoplePerFarm));
    });
  };

  return { settlements, advance };
}
