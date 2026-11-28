// Build and publish preplira.fyi to Cloudflare Workers.
//
//   npm run deploy                 typecheck, test, build, publish
//   npm run deploy -- --dry-run    everything except the upload
//   npm run deploy -- --skip-tests
//   npm run deploy -- --allow-dirty   publish even with uncommitted changes (avoid)
//
// Needs CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID in the environment or in .env.local
// (never commit them), or a prior `wrangler login`.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const node = process.execPath;

function run(label, command, commandArgs, options = {}) {
  console.log(`\n▶ ${label}`);
  const result = spawnSync(command, commandArgs, { stdio: "inherit", ...options });
  if (result.status !== 0) {
    console.error(`\n✖ ${label} failed. Nothing was published.`);
    process.exit(result.status ?? 1);
  }
}
function git(...gitArgs) {
  const result = spawnSync("git", gitArgs, { encoding: "utf8" });
  return result.status === 0 ? result.stdout.trim() : "";
}

// Publish only committed work, so Claude and Codex never ship each other's half-finished edits.
const dirty = git("status", "--porcelain", "--untracked-files=no");
if (dirty && !args.has("--allow-dirty") && !dryRun) {
  console.error(
    "✖ There are uncommitted changes. Commit them first (or pass --allow-dirty).\n" + dirty,
  );
  process.exit(1);
}

// Load Cloudflare credentials from .env.local without printing them.
if (existsSync(".env.local")) {
  for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const match = /^(CLOUDFLARE_API_TOKEN|CLOUDFLARE_ACCOUNT_ID)\s*=\s*(.*)$/.exec(line.trim());
    if (match && !process.env[match[1]])
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

if (!args.has("--skip-tests")) {
  run("Typecheck", node, ["node_modules/typescript/bin/tsc", "--noEmit"]);
  run("Tests", node, ["node_modules/vitest/vitest.mjs", "run"]);
}
run("Build", node, ["node_modules/vite/bin/vite.js", "build"]);
run("Package and scan for secrets", node, ["scripts/prepare-sites-build.mjs"]);

const commit = git("log", "-1", "--format=%h %s").slice(0, 100) || "manual deploy";
const deployArgs = [
  "node_modules/wrangler/bin/wrangler.js",
  "deploy",
  "--config",
  "wrangler.production.jsonc",
];
if (dryRun) deployArgs.push("--dry-run", "--outdir", ".wrangler/dry-run");
else deployArgs.push("--message", `${commit}${dirty ? " (+uncommitted)" : ""}`);
run(dryRun ? "Check the Worker upload (dry run)" : "Publish to Cloudflare", node, deployArgs);

console.log(dryRun ? "\n✔ Dry run passed. Nothing was published." : `\n✔ Published: ${commit}`);
