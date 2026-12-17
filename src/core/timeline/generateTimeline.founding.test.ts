import { describe, expect, it } from 'vitest';
import { TERRAIN_TYPE } from '../terrain/TERRAIN_TYPE';
import { generateTimeline } from './generateTimeline';
import { LAND_COVER } from './LAND_COVER';
import { MATERIAL } from './MATERIAL';
import { STRUCTURE_KIND } from './STRUCTURE_KIND';

const SEEDS = ['alpha', 'bravo', 'charlie'];

describe.each(SEEDS)('the Founding Era for %s', (seed) => {
  const { terrain, settlements, snapshots } = generateTimeline(seed);
  const built = (structure: Uint8Array): number[] =>
    Array.from(structure.keys()).filter((cell) => structure[cell] !== STRUCTURE_KIND.none);
  const total = (values: Uint32Array | Uint8Array): number => Array.from(values).reduce((a, b) => a + b, 0);
  const count = (structure: Uint8Array, kind: number): number =>
    structure.reduce((n, value) => n + Number(value === kind), 0);

  it('starts empty, then people arrive', () => {
    const [first, second] = snapshots;
    expect(built(first?.structure ?? new Uint8Array())).toEqual([]);
    expect(total(first?.population ?? new Uint32Array())).toBe(0);
    expect(total(second?.population ?? new Uint32Array())).toBeGreaterThan(0);
  });

  it('founds several Settlements on separate plain Cells', () => {
    expect(settlements.length).toBeGreaterThan(1);
    expect(new Set(settlements.map((s) => s.site)).size).toBe(settlements.length);
    for (const { site } of settlements) expect(terrain.types[site]).toBe(TERRAIN_TYPE.plain);
  });

  it('builds only on dry land below the mountains', () => {
    const barred: number[] = [TERRAIN_TYPE.water, TERRAIN_TYPE.river, TERRAIN_TYPE.mountain];
    for (const { structure } of snapshots) {
      expect(built(structure).filter((c) => barred.includes(terrain.types[c] ?? -1))).toEqual([]);
    }
  });

  it('never loses population or Structures', () => {
    snapshots.slice(1).forEach((next, i) => {
      const before = snapshots[i] ?? next;
      expect(next.population.every((p, s) => p >= (before.population[s] ?? 0))).toBe(true);
      expect(built(before.structure).every((c) => next.structure[c] === before.structure[c])).toBe(true);
    });
  });

  it('houses everyone and farms the land', () => {
    for (const { structure, population } of snapshots) {
      expect(count(structure, STRUCTURE_KIND.house) * 5).toBeGreaterThanOrEqual(total(population));
      if (total(population) > 0) expect(count(structure, STRUCTURE_KIND.farm)).toBeGreaterThan(0);
    }
  });

  it('builds in wood and clears the forest it builds on', () => {
    for (const { structure, material, landCover } of snapshots) {
      for (const cell of built(structure)) {
        expect(material[cell]).toBe(MATERIAL.wood);
        expect(landCover[cell]).toBe(LAND_COVER.open);
      }
    }
  });
});
