---
name: tune
description: Open the live tuning panel so you can adjust Generation and appearance Parameters yourself, then keep the values you like.
argument-hint: "[area, such as rivers, growth or house]"
disable-model-invocation: true
---

# Tune

The user drives. They move the controls and judge the result; you put the right controls in front of them and write down what they choose. Offer an opinion on a value when they ask for one.

Parameters live in `src/core/params/GENERATION_PARAMS.ts` and `src/render/APPEARANCE_PARAMS.ts`. The panel builds itself from those two objects.

## 1. Open the panel

Match the requested area to group names in the two files; with no area, use none. If the area depends on a number or colour still hard-coded elsewhere, [expose it](#expose-a-parameter) first.

Start `yarn dev` in the background, unless this session already has it running, and read the port from its output. Give the user the link, with a seed so that reloads show the same city:

`http://localhost:<port>/?seed=<seed>&tune=<group>,<group>`

With the link, name the two or three Parameters most likely to matter for what they asked, and what moving each one does. Then end your turn: the next move is theirs.

## 2. Iterate

The user may go round this many times. Between messages, leave the server running and the source as it is, unless they ask for one of these:

- **A control that is missing**: expose it. The page reloads with their changes, camera and year intact.
- **A wider slider**: edit `src/tuning/PARAM_RANGES.ts`. The number box already accepts values beyond the slider.
- **An effect no Parameter can reach**: say so, and propose the change to the code as a separate step.

## 3. Keep

The user pastes the output of **Copy changes**: one `path: old → new` line per Parameter. `generation.…` paths are in the first file, `appearance.…` in the second.

1. Check that each `old` matches the source. If one differs, ask which value they want.
2. Write every `new` value, and correct any comment it makes untrue.
3. Run `yarn test`, `yarn typecheck` and `yarn lint`. A failing invariant means the values break the world for some seed: report which invariant and which Parameter, and let the user choose the new value. The tests stay as they are.

Kept values become the new defaults, so the panel's count drops to 0 and the user can carry on from there. Done when every pasted line is in the source and the checks have been reported.

## Expose a parameter

1. Move the literal into the matching group, keeping its value. A number is a slider and a `'#rrggbb'` string is a colour picker; the panel supports only those two, exactly one group deep. A comment says what the value does when the name cannot.
2. Read it from the params argument where it was used, passing the group down if needed. `src/core` receives Parameters as arguments, so Generation stays a pure function of seed and Parameters.
3. For a number, add its range to `PARAM_RANGES.ts`; the typecheck fails until you do.

Done when the typecheck passes and moving the control changes the world.

## Couplings worth telling the user

- `relief.seaShare` and `terrainTypes.hillFrom`/`mountainFrom` are percentiles. `relief.heightScale` therefore leaves the sea and mountains the same size, but makes more ground count as too steep for plain.
- `commerce.startYear` moves the Commerce marker on the Timeline slider; nothing commercial exists before it, so scrub past it to judge `commerce`.
- All of `sites`, `growth` and `layout` draw from one random stream. Changing one can move Settlements or reshuffle houses as a side effect, so judge the overall pattern rather than one house.
- A look at one seed can mislead. Before keeping `generation` values, suggest trying them on another: changing `seed` in the URL keeps the changes in the same tab.
- The ASCII view has its own palette in `src/ascii/GLYPHS.ts`, which the panel does not cover.
