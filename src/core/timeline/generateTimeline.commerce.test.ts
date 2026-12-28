import { describe, expect, it } from 'vitest';
import { neighbours } from '../terrain/neighbours';
import { TERRAIN_TYPE } from '../terrain/TERRAIN_TYPE';
import { GENERATION_PARAMS } from '../params/GENERATION_PARAMS';
import { erasOf } from './erasOf';
import { generateTimeline } from './generateTimeline';
import { STRUCTURE_KIND } from './STRUCTURE_KIND';

const SEEDS = ['alpha', 'bravo', 'charlie'];
const COMMERCE = erasOf(GENERATION_PARAMS).find((era) => era.name === 'Commerce')?.firstStep ?? Infinity;

describe.each(SEEDS)('the Commerce Era for %s', (seed) => {
  const { terrain, snapshots } = generateTimeline(seed);
  const cellsOf = (values: Uint8Array, wanted: (value: number) => boolean): number[] =>
    Array.from(values.keys()).filter((cell) => wanted(values[cell] ?? 0));
  const markets = (structure: Uint8Array): number[] => cellsOf(structure, (k) => k === STRUCTURE_KIND.market);

  it('has no markets before the Era and some after it', () => {
    snapshots.slice(0, COMMERCE).forEach(({ structure }) => expect(markets(structure)).toEqual([]));
    expect(markets(snapshots.at(-1)?.structure ?? new Uint8Array())).not.toEqual([]);
  });

  it('puts markets and roads only on dry land below the mountains', () => {
    const barred: number[] = [TERRAIN_TYPE.water, TERRAIN_TYPE.river, TERRAIN_TYPE.mountain];
    for (const { structure, road } of snapshots) {
      const used = [...markets(structure), ...cellsOf(road, (v) => v === 1)];
      expect(used.filter((cell) => barred.includes(terrain.types[cell] ?? -1))).toEqual([]);
    }
  });

  it('never builds a Structure on a road', () => {
    for (const { structure, road } of snapshots) {
      const clash = cellsOf(structure, (k) => k !== STRUCTURE_KIND.none).filter((cell) => road[cell]);
      expect(clash).toEqual([]);
    }
  });

  it('never loses a market or a road', () => {
    snapshots.slice(1).forEach((next, i) => {
      const before = snapshots[i] ?? next;
      expect(markets(before.structure).every((cell) => next.structure[cell] === STRUCTURE_KIND.market)).toBe(true);
      expect(cellsOf(before.road, (v) => v === 1).every((cell) => next.road[cell] === 1)).toBe(true);
    });
  });

  it('keeps every market within a Cell of a road or a house', () => {
    const { structure, road } = snapshots.at(-1) ?? snapshots[0] ?? { structure: new Uint8Array(), road: new Uint8Array() };
    for (const market of markets(structure)) {
      const near = neighbours(market, terrain.size);
      expect(near.some((cell) => road[cell] || structure[cell] === STRUCTURE_KIND.house)).toBe(true);
    }
  });

  it('lays no rail yet', () => {
    for (const { rail } of snapshots) expect(rail.every((v) => v === 0)).toBe(true);
  });
});

describe('the Commerce Parameters', () => {
  const marketsAtEnd = (startYear: number, secondMarketAt: number): number => {
    const { snapshots } = generateTimeline('alpha', { ...GENERATION_PARAMS, commerce: { ...GENERATION_PARAMS.commerce, startYear, secondMarketAt } });
    return snapshots.at(-1)?.structure.filter((kind) => kind === STRUCTURE_KIND.market).length ?? 0;
  };

  it('set how many markets a Settlement grows into', () => {
    const { startYear } = GENERATION_PARAMS.commerce;
    expect(marketsAtEnd(startYear, 20)).toBeGreaterThan(marketsAtEnd(startYear, 1_000_000));
  });
});
