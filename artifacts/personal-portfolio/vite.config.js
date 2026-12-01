import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = path.dirname(fileURLToPath(import.meta.url));
const configuredPort = Number(process.env.PORT);
const port = Number.isInteger(configuredPort) && configuredPort > 0
  ? configuredPort
  : undefined;

export default defineConfig({
  root,
  base: "/",
  build: {
    outDir: path.resolve(root, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: [
        "index.html",
        "about.html",
        "education.html",
        "courses.html",
        "projects.html",
        "interests.html",
        "future-plans.html",
        "contact.html",
      ].map((file) => path.resolve(root, file)),
    },
  },
  server: {
    ...(port ? { port } : {}),
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    ...(port ? { port } : {}),
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
