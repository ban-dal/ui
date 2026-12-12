/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vite"

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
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
              /^(react(-dom)?|@ui-sdk|@tiptap|lucide-react|es-hangul)(\/|$)/.test(id) &&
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
