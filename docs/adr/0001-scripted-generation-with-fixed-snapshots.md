# Scripted generation with fixed Snapshots

The city's history is produced by a seeded, scripted pipeline that runs once at load and stores a complete Snapshot every 5 years (years 0 to 400, 81 Snapshots). We chose this over a live forward simulation or an event log replayed on scrub, so that scrubbing the Timeline is an instant lookup and the 3D and ASCII views read identical data. The README's word "simulate" should be read in this sense.

## Considered Options

- **Live forward simulation**: more emergent, but scrubbing backwards requires replay or checkpoints, and it is much harder to keep deterministic and testable.
- **Event log with replay**: compact, but adds reconstruction cost and complexity for no benefit at this world size (256×256 Cells).

## Consequences

- Terrain is fixed across all Snapshots; only land cover and structures change.
- Transitions between Snapshots are hard cuts, with no tweening.
- Memory scales with Snapshot count × Cell count, which is acceptable at this scale.
