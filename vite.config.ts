import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

// Use the official React plugin if available; dynamic imports for optional plugins below.

export default async () => {
  const plugins: any[] = [];

  // try to use official React plugin (install @vitejs/plugin-react in devDependencies)
  try {
    const reactPlugin = (await import("@vitejs/plugin-react")).default;
    plugins.push(reactPlugin());
  } catch (e) {
    // plugin not installed — continue without it
  }

  // optional: try to load Replit plugins only if available (no top-level await)
  try {
    const carto = (await import("@replit/vite-plugin-cartography")).default;
    plugins.push(carto());
  } catch (e) {}
  try {
    const devBanner = (await import("@replit/vite-plugin-dev-banner")).default;
    plugins.push(devBanner());
  } catch (e) {}

  return defineConfig({
    plugins,
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "client", "src"),
        "@shared": path.resolve(import.meta.dirname, "shared"),
        "@assets": path.resolve(import.meta.dirname, "attached_assets"),
      },
    },
    root: path.resolve(import.meta.dirname, "client"),
    build: {
      outDir: path.resolve(import.meta.dirname, "dist/public"),
      emptyOutDir: true,
    },
    server: {
      port: 5173,
      fs: {
        strict: true,
        deny: ["**/.*"],
      },
    },
    esbuild: {
      // ensure no top-level await transform issues
    },
  });
};
