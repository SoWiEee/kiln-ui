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
})
