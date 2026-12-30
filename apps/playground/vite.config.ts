import { fileURLToPath, URL } from "node:url"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // Registry source, as a project gets it after `shadcn-vue add`.
      "@kiln": fileURLToPath(new URL("../../registry/kiln", import.meta.url)),
    },
  },
  server: { fs: { allow: ["../.."] } },
  // Pre-bundle every UI SDK entry the registry uses, so the dev server never
  // re-optimizes and reloads the page mid-test ("504 Outdated Optimize Dep").
  optimizeDeps: {
    include: [
      "@ui-sdk/core/testing",
      ...[
        "accordion", "alert-dialog", "button", "checkbox", "combobox", "dialog", "drawer", "field", "input", "menu",
        "popover", "progress", "radio", "select", "slider", "switch", "tabs", "textarea", "toast", "tooltip",
      ].map(
        (name) => `@ui-sdk/vue/${name}`,
      ),
    ],
  },
})
