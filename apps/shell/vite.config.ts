import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
import path from "path";

// Import config directly since we're using alias
const getConfig = () => {
  const getEnvVar = (key: string, defaultValue: string): string => {
    if (typeof import.meta !== "undefined" && import.meta.env) {
      return import.meta.env[key] || defaultValue;
    }
    if (typeof process !== "undefined" && process.env) {
      return process.env[key] || defaultValue;
    }
    return defaultValue;
  };
  return {
    apiBaseUrl: getEnvVar("VITE_API_BASE_URL", "http://localhost:3000/api"),
    env: (getEnvVar("NODE_ENV", "development") || "development") as "development" | "production" | "test",
    mfeRemotes: {
      auth: getEnvVar("VITE_MFE_AUTH_URL", "http://localhost:3001"),
      dashboard: getEnvVar("VITE_MFE_DASHBOARD_URL", "http://localhost:3002"),
      loans: getEnvVar("VITE_MFE_LOANS_URL", "http://localhost:3003"),
    },
  };
};

const config = getConfig();

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "shell",
      remotes: {
        auth_mfe: `${config.mfeRemotes.auth}/assets/remoteEntry.js`,
        dashboard_mfe: `${config.mfeRemotes.dashboard}/assets/remoteEntry.js`,
        loans_mfe: `${config.mfeRemotes.loans}/assets/remoteEntry.js`,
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
  optimizeDeps: {
    include: ["@mui/material", "@mui/icons-material", "@emotion/react", "@emotion/styled"],
  },
  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 3000,
    cors: true,
  },
});
