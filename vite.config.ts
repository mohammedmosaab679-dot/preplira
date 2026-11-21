// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";
import { createReadStream, existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const privatePackId = "virtual:preplira-private-pack";
const privatePackDir = resolve(".preview/pdf-import");
let servePrivatePack = false;

export default defineConfig({
  plugins: [
    {
      name: "preplira-private-question-pack",
      config(_config, { command, mode }) {
        servePrivatePack =
          command === "serve" &&
          mode !== "test" &&
          process.env["PREPLIRA_PRIVATE_QUESTION_PACK"] === "1";
        return servePrivatePack ? { server: { host: "127.0.0.1", cors: false } } : undefined;
      },
      resolveId(id) {
        return id === privatePackId ? "\0" + id : null;
      },
      load(id) {
        if (id !== "\0" + privatePackId) return null;
        const file = resolve(privatePackDir, "local-data.json");
        const packet = resolve(privatePackDir, "dsatuz-hard-math.json");
        if (servePrivatePack && (existsSync(file) || existsSync(packet))) {
          const local = existsSync(file)
            ? JSON.parse(readFileSync(file, "utf8"))
            : { questions: [], papers: [] };
          if (existsSync(file)) this.addWatchFile(file);
          if (existsSync(packet)) {
            this.addWatchFile(packet);
            local.mathPacket = JSON.parse(readFileSync(packet, "utf8"));
          }
          return "export default " + JSON.stringify(local);
        }
        return 'export default {"questions":[],"papers":[]}';
      },
      configureServer(server) {
        if (!servePrivatePack) return;
        server.middlewares.use("/__local-question-art", (req, res) => {
          const name = /^\/([a-z0-9-]+\.webp)$/.exec(req.url ?? "")?.[1];
          const loopback = ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(
            req.socket.remoteAddress ?? "",
          );
          const path = name && loopback ? resolve(privatePackDir, "assets", name) : "";
          if (!path || !existsSync(path)) {
            res.statusCode = 404;
            res.end();
            return;
          }
          res.setHeader("Content-Type", "image/webp");
          res.setHeader("Cache-Control", "private, no-store");
          createReadStream(path).pipe(res);
        });
      },
    },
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
          "PREPLIRA_USERNAME_NAMESPACE",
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
