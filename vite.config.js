import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",

      manifest: {
        name: "CashLab",
        short_name: "CashLab",
        description: "CashLab — Fake CashApp Demo",
        theme_color: "#00d54a",
        background_color: "#000000",
        display: "standalone",
        scope: "/",
        start_url: "/",

        // ICONOS REALES
        icons: [
          {
            src: "/CashApp.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "/CashApp2.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      }
    })
  ],

  server: {
    port: 5173
  }
});
