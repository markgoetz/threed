# Plain CSS, linted, for the UI chrome

The UI chrome (seed label, Timeline, mode toggles, ASCII view overlays) is styled with plain CSS files, one per component, imported from the TypeScript module that builds the element, and linted with Stylelint. We chose this over adopting a CSS library, which PLAN step 10 originally called for. The chrome is a few small elements built imperatively over a canvas, so a library's components and utilities would mostly be overridden or left unused.

Conventions: class selectors only (IDs are for JavaScript lookups); shared classes for repeated patterns; colours and sizes come from custom properties in `src/ui/tokens.css`; native CSS nesting, with no Vite config or CSS transformer; TypeScript sets state through classes and custom properties, never `style.<property>`.

## Considered Options

- **Tailwind v4**: utility classes fit the imperative `createElement` code, but it needs a `vite.config.ts` and a new dependency, and the class strings clutter code that styles roughly 40 lines of CSS.
- **Classless or light libraries (Pico, Open Props)**: small, but they style the whole page and fight the fixed overlay layout; the segmented toggle and translucent panels would still be hand-written.
- **Bootstrap**: too large and opinionated for a dark panel over a canvas; most of it would be overridden.
- **Sass**: nesting and variables are already covered by native CSS, so it adds a dependency for no gain.
- **Plain CSS without a linter**: the conventions above would rest on review alone.

## Consequences

- Stylelint is a new dev dependency, justified because it is the only way to enforce the conventions mechanically (no IDs, class naming, no raw colours outside the tokens file). `yarn lint` runs ESLint and Stylelint.
- We write and maintain the styles ourselves; there is no component kit to lean on if the UI grows, such as Era markers in the Timeline.
- Styles move out of `index.html`, which keeps only the `html, body` reset. Static styling leaves TypeScript.
- Reversible: the styles are small and self-contained, so adopting a library later is a cheap change.
