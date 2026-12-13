/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vite"
import { packageDocs, publicSnippet } from "./scripts/package-docs.ts"

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    mode === "library" && packageDocs(),
    {
      name: "docs-snippets",
      enforce: "pre",
      async transform(source, id) {
        if (!id.endsWith("?snippet")) return
        const { codeToTokens } = await import("shiki")
        const { tokens } = await codeToTokens(publicSnippet(source), {
          lang: id.endsWith(".sh?snippet")
            ? "shellscript"
            : id.endsWith(".md?snippet")
              ? "markdown"
              : "tsx",
          themes: { light: "light-plus", dark: "dark-plus" },
          // Shiki looks up token colors by lowercase hex value.
          colorReplacements: {
            "light-plus": {
              "#d16969": "#B74D4D",
              "#267f99": "#2449D8",
              "#e50000": "#7124BA",
              "#a31515": "#16365C",
              "#800000": "#303030",
              "#af00db": "#672DB5",
              "#0000ff": "#2449D8",
              "#000000": "#303030",
            },
            "dark-plus": { "#808080": "#929292" },
          },
          defaultColor: false,
        })
        const lines = tokens.map((line) =>
          line.map(({ content, htmlStyle }) => [
            content,
            htmlStyle?.["--shiki-light"],
            htmlStyle?.["--shiki-dark"],
          ]),
        )
        return { code: "export default " + JSON.stringify(lines), map: null }
      },
    },
  ],
  optimizeDeps: {
    entries: ["index.html", "src/test/graphite.test.tsx", "src/examples/*.tsx"],
    include: ["@ui-sdk/react/agent", "@tiptap/react", "@tiptap/starter-kit", "lucide-react"],
  },
  build:
    mode === "library"
      ? {
          copyPublicDir: false,
          cssTarget: "chrome125",
          lib: {
            entry: "src/library.ts",
            formats: ["es"],
            fileName: "index",
            cssFileName: "styles",
          },
          rolldownOptions: {
            external: (id) =>
              /^(react(-dom)?|@ui-sdk|@tiptap|@tanstack|lucide-react|es-hangul)(\/|$)/.test(id) &&
              !id.endsWith(".css"),
          },
        }
      : { outDir: "dist-docs", cssTarget: "chrome125" },
  test: {
    name: "components",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({ launchOptions: process.env.CHROME ? { channel: "chrome" } : {} }),
      instances: [{ browser: "chromium" as const }],
    },
  },
}))
