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
  styles.ts                 # shared Tailwind classes, styled from data-* state
  ui-sdk/<name>.tsx         # @ui-sdk/react implementation
  base-ui/<name>.tsx        # @base-ui/react implementation
  index.ts                  # <name>Implementations map, keyed by ImplementationId
  <name>.stories.tsx        # renders the implementation picked in the Storybook toolbar, plus a Comparison story
  <name>.contract.test.tsx  # describe.each over every implementation: keyboard, focus, ARIA, screenshot
```

- `npm run storybook`: browse components; switch libraries with the Implementation toolbar.
- `npm run test:components`: contract tests in Chromium. `npm run test:update-screenshots` rewrites the reference screenshots.
- `npm run test:storybook`: runs every story's play function and the a11y checks.
