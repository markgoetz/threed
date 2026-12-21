# Build plan

Thin vertical slice first, then deepen era by era. Design decisions are in [GLOSSARY.md](GLOSSARY.md) and [docs/adr/](docs/adr/).

1. **Scaffold**: TypeScript + Vite + ThreeJS + Vitest. Core (`src/core`) is DOM-free; rendering lives separately. Add ESLint (including a 300-line `max-lines` cap and a one-export-per-file rule) and `tsc --noEmit`, wired to `yarn lint` and `yarn typecheck`.
2. **Seeded RNG and noise**: self-contained PRNG, seed read from and written to the URL query string (`?seed=`).
3. **Terrain**: 256×256 heightmap, coastline, rivers, mountains, terrain types, forestation. Render as a single low-poly mesh. Fly camera.
4. **Snapshot data model**: per-Cell terrain, land cover, Structure (kind + material), road and rail flags; per-Settlement population, with Settlements able to combine into a city. Timeline of 81 Snapshots (5-year steps, years 0 to 400).
5. **First pipeline stage**: first arrival, residences, agriculture. Instanced meshes per Structure kind. Timeline slider with hard cuts.
6. **ASCII view**: top-down glyph render of the current Snapshot with legend, pan/zoom, camera marker.
7. **Walk camera**: terrain-following first person, fly toggle, no collision.
8. **Remaining stages**, one Era each: commerce, trade (trading posts, ports), civic improvement (sanitation, parks), industrial (factories, ground transport by rail), post-industrial (public transport and other amenities). Material evolution (rebuilds) runs across them. Era markers in the timeline UI.
9. **Tests and tuning**: invariant tests per stage for fixed seeds; measure generation time and add a Web Worker only if over ~2 s.
10. **Plain CSS for the UI chrome** (later): move the hand-written styles in `index.html` into linted per-component CSS files with shared tokens, per [ADR 0002](docs/adr/0002-plain-css-for-ui-chrome.md).
