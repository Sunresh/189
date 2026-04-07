import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  plugins: [
    react(),
    viteSingleFile()
  ],

  build: {
    minify: "esbuild",
    sourcemap: false,
    cssCodeSplit: false,
  },

  server: {
    port: 3880
  }
});
