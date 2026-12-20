import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/divya-portfolio/",
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});

