import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build` untuk GitHub Pages: Three.js dimuat terpisah setelah halaman tampil.
// `npm run build:satu` menggabungkan semuanya ke satu berkas HTML.
export default defineConfig(({ mode, isSsrBuild }) => {
  const satu = mode === "satu" && !isSsrBuild;
  return {
    base: "/",
    publicDir: satu ? false : "public",
    plugins: [react(), tailwindcss(), ...(satu ? [viteSingleFile()] : [])],
    build: { outDir: satu ? "dist-satu" : "dist", chunkSizeWarningLimit: 1000, assetsInlineLimit: mode === "satu" ? 1e8 : 4096 },
  };
});
