import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "stokku",
    compatibilityDate: "2026-12-25",
    entrypoint: "./src/worker/index.ts",
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
  },
});