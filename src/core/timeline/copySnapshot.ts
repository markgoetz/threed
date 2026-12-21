import type { Snapshot } from './Snapshot';
import type { StructureKinds } from './StructureKinds';

/** An independent copy of `state`, stamped with `year`. */
export function copySnapshot(state: Snapshot, year: number): Snapshot {
  return {
    year,
    landCover: state.landCover.slice(),
    structure: state.structure.slice() as StructureKinds,
    material: state.material.slice(),
    road: state.road.slice(),
    rail: state.rail.slice(),
    population: state.population.slice(),
    joinedTo: state.joinedTo.slice(),
  };
}
