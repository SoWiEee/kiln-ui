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
        "accordion", "alert-dialog", "autocomplete", "avatar", "button", "calendar", "carousel", "checkbox",
        "collapsible", "color-picker", "combobox", "command", "date-input", "date-picker", "dialog", "drawer",
        "field", "file-input", "hover-card", "image-cropper", "input", "label", "listbox", "menu", "menubar",
        "meter", "navigation-menu", "number-input", "otp-input", "pagination", "password-input", "popover",
        "progress", "radio", "rating", "resizable", "scroll-area", "segmented-control", "select", "separator",
        "slider", "stepper", "switch", "tabs", "textarea", "time-input", "timeline", "toast", "toggle",
        "token-input", "toolbar", "tooltip", "tree", "trigger-menu", "waterfall",
      ].map(
        (name) => `@ui-sdk/vue/${name}`,
      ),
    ],
  },
})
