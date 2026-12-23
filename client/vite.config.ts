import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Forward /api/* to the Express server so the client can use relative URLs
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
});
