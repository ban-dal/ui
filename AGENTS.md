# AGENTS.md

## Base UI

Before using Base UI, read `node_modules/@base-ui/react/docs/index.md` and the page of each component you touch in `node_modules/@base-ui/react/docs/react/components/<name>.md`. The installed docs match the installed version, so prefer them over memory. Read `react/handbook/composition.md` for the render prop and `react/handbook/animation.md` before changing transitions.

## Components

Use Base UI as the single headless implementation. Build a component by hand only when Base UI has no counterpart. Read DESIGN.md before changing interaction or visual behavior. Use Modern Web Guidance for browser behavior, accessibility and motion. Use Lucide for icons.

- Wrap Base UI parts with `part(Component, slot, className)` from src/components/shared/part.tsx so every element carries a data-slot and its own class. Merge a caller's className with `mergeClassName()` when you render an element directly. Keep Base UI's prop names. Popup wrappers merge Portal, Positioner and Popup and take placement props through `splitPlacement()`.
- Run a caller's event handler before the part's own with `handle()` from src/components/shared/handler.ts. Browsers cannot reset a value kept in React state: wrap a Base UI form control with `resettable()`, or call `useFormReset()` when the component owns the state.
- Style states with the attributes Base UI sets, such as data-popup-open, data-panel-open, data-highlighted, data-starting-style and data-ending-style.
- Keep <name>.tsx and index.ts together in src/components/<name>/. Add types.ts when the component has props of its own and describe each prop with a Korean JSDoc line, which the API table uses. Register exports in src/index.ts.
- Keep component states, transitions and keyframes in <name>.module.css and import it directly. Add styles.ts only when a part combines classes from several modules. Start modules with `@layer theme, base, components, utilities;` and `@reference "../../styles/globals.css";`. Put rules in the components layer. Prefer CSS transitions; use the Web Animations API only when a value is known at runtime or the animation must be cancelled from code. Use data attributes, native nesting, @starting-style and reduced motion where appropriate.
- Style parts through their class, not `[data-slot]`. Use a data-slot selector only to reach a part of another component or a caller's markup. Rules shared by several components live in src/components/shared/*.module.css in the `components.base` layer, so a component's own rules always win; import them before the component's module. Every input-like control takes its fill, border and states from `surface` and `states` in shared/field.module.css, and a bare input inside such a control uses `text`; a component only sets size and layout.
- Use src/styles/tokens.css for tokens. src/styles/base.css holds only the reset, the focus ring and the row, stack and label helpers. Tailwind utilities are for layout and overrides. Respect the host app's font and page typography.
- Add a working example to src/examples and one entry to src/docs/components.ts, which holds the description, usage, keys, extra examples and the Base UI parts for the API table. The sidebar follows the order of that list. The docs site renders the same source it shows. Regenerate API metadata via node scripts/api.mjs when needed.
- Add browser contracts for keyboard, focus, accessible names and state transitions.

## Commands

- npm run dev starts the Vite documentation site.
- npm test runs Chromium tests.
- npm run build generates the library and the documentation site.
- npm run test:docs checks the built pages in light and dark mode.
- npm run lint checks source files.
- npm run format formats the repository with Prettier.
