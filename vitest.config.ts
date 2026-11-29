import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "empty-private-question-pack",
      resolveId(id) {
        return id === "virtual:preplira-private-pack" ? "\0" + id : null;
      },
      load(id) {
        return id === "\0virtual:preplira-private-pack"
          ? "export default { questions: [], papers: [] }"
          : null;
      },
    },
  ],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    // Screen tests render whole exams and question banks; 5s is too tight when the full suite runs in parallel.
    testTimeout: 20000,
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
