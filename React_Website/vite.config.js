import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import projectContentPlugin from "./scripts/project-content-plugin.mjs";

export default defineConfig({
  base: "/My-Projects/",
  plugins: [
    projectContentPlugin(),
    {
      name: "load-js-as-jsx",
      enforce: "pre",
      async transform(code, id) {
        if (!id.match(/src\/.*\.js$/)) {
          return null;
        }

        return transformWithOxc(code, id, {
          lang: "jsx",
          jsx: { runtime: "automatic" },
        });
      },
    },
    react(),
    tailwindcss(),
  ],
  optimizeDeps: {
    // The dependency scan skips project plugins, so it needs to be told that src/*.js contains JSX.
    rolldownOptions: {
      moduleTypes: { ".js": "jsx" },
    },
  },
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 700,
  },
});
