import { resolve } from "node:path";
import { defineConfig } from "vite";
export default defineConfig({
  server: { watch: { ignored: ["**/analysis/**"] } },
  build: {
    rollupOptions: {
      // The Chinese page at / and the English page at /en/ share one bundle.
      input: { zh: resolve(import.meta.dirname, "index.html"), en: resolve(import.meta.dirname, "en/index.html") },
      output: { manualChunks: { three: ["three"] } },
    },
  },
});
