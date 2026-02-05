import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "dashboard_mfe",
      filename: "remoteEntry.js",
      exposes: {
        "./DashboardRoutes": "./src/routes/DashboardRoutes",
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: "^18.3.0",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^18.3.0",
        },
        "react-router-dom": {
          singleton: true,
          requiredVersion: "^6.26.0",
        },
      },
    }),
  ],
  resolve: {
    alias: {
      "@mfe/ui": path.resolve(__dirname, "../../packages/ui/src"),
      "@mfe/core": path.resolve(__dirname, "../../packages/core/src"),
    },
  },
  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: "esm",
      },
    },
  },
  server: {
    port: 3002,
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
  preview: {
    port: 3002,
    cors: true,
  },
});
