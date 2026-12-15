# threed: agent standards

Procedurally generated fictional city, browsable through time. Read [GLOSSARY.md](GLOSSARY.md) for the project's vocabulary and use its terms in code, comments, commits and PRs. Read [docs/adr/](docs/adr/) before changing architecture. [PLAN.md](PLAN.md) holds the build order.

## Architecture

- `src/core` is pure TypeScript: generation, Snapshots, seeded PRNG. It imports no DOM, no ThreeJS, and not `Math.random`, `Date.now` or any other non-deterministic source. The same seed yields an identical Timeline.
- Rendering (3D, ASCII) and UI live outside `src/core` and only read Snapshots.
- Snapshots are fixed and complete. Store them as typed arrays, not object graphs.
- Everything visual is generated in code: low-poly, flat-shaded, no textures, no external assets.
- New dependencies need a one-line justification in the PR. Default to none.

## Workflow

- `master` is protected: work on a feature branch and open a pull request. Never push to `master`.
- Commit small, one concern each. Subject line in the imperative, under 72 characters.
- Use `yarn` (Yarn 4, PnP). Never run `npm`.
- Done means: `yarn test`, the typecheck and the linter all pass, and for visual changes the app has been run and looked at. Report any check that was skipped, with the reason.

## Tests

- Test `src/core` with Vitest, with no browser. Assert invariants over a few fixed seeds (no Structure on water, Eras in order, population never negative), never exact byte output.
- Write a failing test before the fix when fixing a bug.
- Rendering is verified by running the app.

## Code

- TypeScript `strict`. No `any`; use `unknown` and narrow.
- Each file holds at most 300 lines and exactly one export, whether a value or a type. Each exported type lives in its own file. Split a file that outgrows either limit. ESLint enforces both limits.
- Prefer small deep modules: a narrow interface over substantial behaviour.
- Comments explain *why*. Names carry *what*.

## Decisions

- Record a decision as an ADR only when it is hard to reverse, surprising without context, and a real trade-off.
- Update GLOSSARY.md the moment a term is settled. It holds terms only, never implementation detail.
