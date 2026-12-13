# AGENTS.md

## ui-sdk

Before using ui-sdk, follow the ui-sdk skill if installed and read `node_modules/@ui-sdk/react/docs/llms.txt`. For a new component also search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `node_modules/@ui-sdk/react/docs/rendering.md`.

## Components

Use ui-sdk as the single headless implementation. Read DESIGN.md before changing interaction or visual behavior. Use Modern Web Guidance for browser behavior, accessibility and motion. Use Lucide for icons.

- Keep types.ts, <name>.tsx, and index.ts together in src/components/<name>/ for custom component props, implementation, and public exports. Register exports in src/index.ts.
- Keep component states, transitions and keyframes in <name>.module.css and map classes in styles.ts. Start modules with `@layer theme, base, components, utilities;` and `@reference "../../styles/globals.css";`. Put rules in the components layer. Use data attributes, native nesting, @starting-style and reduced motion where appropriate.
- Use src/styles/tokens.css for tokens and src/styles/satin.css for common SDK part styling. Tailwind utilities are for layout and overrides. Respect the host app's font and page typography.
- Add a working example to src/examples and an entry in src/catalog.ts. The docs site renders the same source it shows. Regenerate API metadata via node scripts/api.mjs when needed.
- Add browser contracts for keyboard, focus, accessible names and state transitions.

## Commands

- npm run dev starts the Vite documentation site.
- npm run test:components runs Chromium tests.
- npm run build generates the library and the documentation site.
- npm run test:docs checks the built pages in light and dark mode.
- npm run lint checks source files.
