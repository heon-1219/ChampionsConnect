import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// https://vite.dev/config/
export default defineConfig({
  // Use a relative base so the app works when served from a sub-path (e.g. GitHub Pages).
  // This avoids having to hardcode the repo name into the config.
  base: "./",
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
})
