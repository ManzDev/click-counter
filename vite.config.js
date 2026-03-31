import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  base: "/repo-name/",
  publicDir: "../public",
  build: {
    outDir: "../dist",
  },
  test: {
    environment: "happy-dom",
    globals: true
  }
});
