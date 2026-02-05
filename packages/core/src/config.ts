export interface Config {
  apiBaseUrl: string;
  env: "development" | "production" | "test";
  mfeRemotes: {
    auth: string;
    dashboard: string;
    loans: string;
  };
}

const getEnvVar = (key: string, defaultValue: string): string => {
  if (typeof window !== "undefined" && (window as any).__ENV__) {
    return (window as any).__ENV__[key] || defaultValue;
  }
  // Use import.meta.env for Vite (browser environment)
  if (typeof import.meta !== "undefined" && import.meta.env) {
    return import.meta.env[key] || defaultValue;
  }
  // Fallback for Node.js environment (only if process is available)
  if (typeof process !== "undefined" && process.env) {
    return process.env[key] || defaultValue;
  }
  return defaultValue;
};

export const getConfig = (): Config => {
  const env = (getEnvVar("NODE_ENV", "development") || "development") as Config["env"];

  return {
    apiBaseUrl: getEnvVar("VITE_API_BASE_URL", "http://localhost:3000/api"),
    env,
    mfeRemotes: {
      auth: getEnvVar("VITE_MFE_AUTH_URL", "http://localhost:3001"),
      dashboard: getEnvVar("VITE_MFE_DASHBOARD_URL", "http://localhost:3002"),
      loans: getEnvVar("VITE_MFE_LOANS_URL", "http://localhost:3003"),
    },
  };
};
