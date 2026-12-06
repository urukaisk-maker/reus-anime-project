import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    // Permet els hosts de preview (Arena / túnels) sense llistar-los un a un.
    allowedHosts: true,
    proxy: {
      "/api": "http://localhost:5000"
    }
  }
});
