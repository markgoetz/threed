import { describe, expect, it } from 'vitest';
import { TERRAIN_TYPE } from '../terrain/TERRAIN_TYPE';
import { generateTimeline } from './generateTimeline';
import { LAND_COVER } from './LAND_COVER';
import type { Snapshot } from './Snapshot';

const SEEDS = ['alpha', 'bravo', 'charlie'];
const PER_CELL = ['landCover', 'structure', 'material', 'road', 'rail'] as const;

const same = (a: Snapshot, b: Snapshot): boolean =>
  a.year === b.year &&
  [...PER_CELL, 'population' as const, 'joinedTo' as const].every(
    (key) => a[key].length === b[key].length && a[key].every((v, i) => v === b[key][i]),
  );

describe.each(SEEDS)('generateTimeline(%s)', (seed) => {
  const { terrain, settlements, snapshots } = generateTimeline(seed);
  const cells = terrain.size * terrain.size;

  it('covers years 0 to 400 in 81 steps of five', () => {
    expect(snapshots.map((s) => s.year)).toEqual(Array.from({ length: 81 }, (_, i) => i * 5));
  });

  it('has complete Snapshots', () => {
    for (const snapshot of snapshots) {
      for (const key of PER_CELL) expect(snapshot[key]).toHaveLength(cells);
      expect(snapshot.population).toHaveLength(settlements.length);
      expect(snapshot.joinedTo).toHaveLength(settlements.length);
    }
  });

  it('shares no buffers between Snapshots', () => {
    const buffers = snapshots.flatMap((s) => PER_CELL.map((key) => s[key].buffer));
    expect(new Set(buffers).size).toBe(buffers.length);
  });

  it('starts with forest on plains and hills only', () => {
    const cover = snapshots[0]?.landCover ?? new Uint8Array();
    const wooded = Array.from(cover.keys()).filter((cell) => cover[cell] === LAND_COVER.forest);
    expect(wooded.length).toBeGreaterThan(0);
    const allowed: number[] = [TERRAIN_TYPE.plain, TERRAIN_TYPE.hill];
    expect(wooded.every((cell) => allowed.includes(terrain.types[cell] ?? -1))).toBe(true);
  });

  it('builds nothing on the sea', () => {
    for (const { structure, road, rail } of snapshots) {
      const built = terrain.types.some(
        (type, cell) => type === TERRAIN_TYPE.water && !!(structure[cell] || road[cell] || rail[cell]),
      );
      expect(built).toBe(false);
    }
  });
});

describe('generateTimeline', () => {
  it('is deterministic for a seed', () => {
    const first = generateTimeline('alpha').snapshots;
    const second = generateTimeline('alpha').snapshots;
    expect(first.every((snapshot, i) => second[i] && same(snapshot, second[i]))).toBe(true);
  });
});
