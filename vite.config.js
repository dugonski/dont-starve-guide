import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relativa: funciona em https://<user>.github.io/dont-starve-guide/ e localmente
export default defineConfig({
  base: "./",
  plugins: [react()],
});
