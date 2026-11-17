// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";

export default defineConfig({
  plugins: [
    {
      name: "local-server-secrets",
      config(_config, { command, mode }) {
        if (command !== "serve") return;
        // Load local server secrets into the dev process only. Never use Vite's define
        // or VITE_ prefixes for these values; production uses hosting runtime secrets.
        const local = loadEnv(mode, process.cwd(), "");
        for (const key of [
          "OPENAI_API_KEY",
          "OPENAI_MODEL",
          "AI_PREVIEW_FREE",
          "SUPABASE_SERVICE_ROLE_KEY",
          "SUPABASE_URL",
          "SUPABASE_PUBLISHABLE_KEY",
        ]) {
          if (!process.env[key] && local[key]) process.env[key] = local[key];
        }
        process.env["SUPABASE_URL"] ||= local["VITE_SUPABASE_URL"];
        process.env["SUPABASE_PUBLISHABLE_KEY"] ||= local["VITE_SUPABASE_PUBLISHABLE_KEY"];
      },
    },
  ],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
