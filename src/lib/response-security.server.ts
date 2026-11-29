import { AsyncLocalStorage } from "node:async_hooks";

const requestNonce = new AsyncLocalStorage<string>();

export function getRequestNonce() {
  return requestNonce.getStore();
}

export function withRequestNonce<T>(callback: (nonce: string) => T): T {
  const random = crypto.getRandomValues(new Uint8Array(18));
  const nonce = btoa(String.fromCharCode(...random));
  return requestNonce.run(nonce, () => callback(nonce));
}

export function isPrivateSourcePath(pathname: string) {
  let path: string;
  try {
    path = decodeURIComponent(pathname).replaceAll("\\", "/");
  } catch {
    return true;
  }
  return (
    /(?:^|\/)(?:\.git|\.env(?:\.[^/]*)?|\.openai|node_modules|\.preview|\.output|\.wrangler|\.dev\.vars)(?:\/|$)/i.test(
      path,
    ) ||
    /\.(?:map|ts|tsx|jsx|mts|cts|pem|pfx|key)$/i.test(path) ||
    /^\/(?:src|supabase|drizzle|scripts)(?:\/|$)/i.test(path) ||
    /^\/(?:package(?:-lock)?\.json|tsconfig\.json)$/i.test(path)
  );
}

function getSupabaseOrigin() {
  const configured = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
  if (!configured) return undefined;
  try {
    const url = new URL(configured);
    return url.protocol === "https:" ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

export function secureResponse(request: Request, response: Response, nonce: string) {
  const url = new URL(request.url);
  const live = url.hostname === "preplira.fyi" || url.hostname === "www.preplira.fyi";
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (live && url.protocol === "https:") {
    headers.set("Strict-Transport-Security", "max-age=31536000");
  }
  if (
    !import.meta.env.DEV &&
    headers.get("content-type")?.includes("text/html") &&
    !headers.has("Content-Security-Policy")
  ) {
    const connect = ["'self'", getSupabaseOrigin()].filter(Boolean);
    const policy = [
      "default-src 'self'",
      `script-src 'self' 'nonce-${nonce}'`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      `connect-src ${connect.join(" ")}`,
      "worker-src 'self' blob:",
      "frame-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'none'",
      "form-action 'self'",
    ];
    if (live) {
      policy.push("frame-ancestors 'none'");
      headers.set("X-Frame-Options", "DENY");
    }
    headers.set("Content-Security-Policy", policy.join("; "));
    headers.set("Cache-Control", "private, no-store");
  } else if (request.headers.has("authorization")) {
    headers.set("Cache-Control", "private, no-store");
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
