# AGENTS.md

## ui-sdk

Before using ui-sdk:

- Follow the `ui-sdk` skill if it is installed.
- Read `node_modules/@ui-sdk/react/docs/llms.txt`.

To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `node_modules/@ui-sdk/react/docs/rendering.md`.

## Component layout

Each atomic component has one props contract and one implementation per headless library, so the libraries can be compared like shadcn's Radix and Base UI variants:

```
src/components/<name>/
  types.ts                  # shared props contract
  <name>.module.css         # states, pseudo-classes, transitions and keyframes, styled from data-* state
  styles.ts                 # maps the module's classes to the parts both implementations render
  ui-sdk/<name>.tsx         # @ui-sdk/react implementation
  base-ui/<name>.tsx        # @base-ui/react implementation
  index.ts                  # <name>Implementations map, keyed by ImplementationId
  <name>.stories.tsx        # renders the implementation picked in the Storybook toolbar, plus a Comparison story
  <name>.contract.test.tsx  # describe.each over every implementation: keyboard, focus, ARIA
```

## Styling

- Components style themselves in a CSS Module, not Tailwind classes. Use native nesting, `@starting-style` and `@media (prefers-reduced-motion)` there, and read tokens from `src/styles/tokens.css` with `var()`.
- Each module starts with `@layer theme, base, components, utilities;` and `@reference "../../styles/globals.css";`, and puts its rules in `@layer components`, so a Tailwind utility passed through `className` still wins. `--spacing()` and `@variant` work there.
- Tailwind is for tokens, page and story layout, and one-off overrides through `className`.

## Commands

- `npm run storybook`: browse components; switch libraries with the Implementation toolbar. Check visual differences here, with the Comparison story, rather than in tests.
- `npm run test:components`: contract tests in Chromium.
- `npm run test:storybook`: renders every story and runs its a11y checks.
