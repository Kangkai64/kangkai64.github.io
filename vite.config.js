import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_URL || "/",
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 3000, // Increase limit to 3000 kB
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
  },
});
