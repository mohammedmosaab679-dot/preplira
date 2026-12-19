/**
 * Rate limits that hold across Worker instances.
 *
 * In production each limit is a Cloudflare Workers rate-limiting binding (declared under "ratelimits"
 * in wrangler.production.jsonc), which counts across every isolate in a Cloudflare location, unlike a
 * module-level Map that each isolate keeps to itself. Nitro exposes the Worker's bindings on
 * globalThis.__env__ for each request. Where no binding exists (tests, local development) or the
 * binding fails, an in-memory counter with the same limit and period applies instead.
 */
export type RateLimit = {
  /** Name of the Cloudflare rate-limiting binding. */
  binding: string;
  /** Requests allowed per period; must match the binding's "simple.limit". */
  limit: number;
  /** Period in seconds; Cloudflare supports 10 or 60. Must match the binding's "simple.period". */
  period: 10 | 60;
};

type Limiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

const local = new Map<string, { count: number; resetsAt: number }>();

function allowLocally(rule: RateLimit, key: string, now: number) {
  const id = `${rule.binding}:${key}`;
  const entry = local.get(id);
  if (!entry || now >= entry.resetsAt) {
    // Keep the fallback map from growing without bound.
    if (local.size > 10_000) for (const [k, v] of local) if (now >= v.resetsAt) local.delete(k);
    local.set(id, { count: 1, resetsAt: now + rule.period * 1000 });
    return true;
  }
  if (entry.count >= rule.limit) return false;
  entry.count += 1;
  return true;
}

function bindingFor(name: string): Limiter | undefined {
  const env = (globalThis as { __env__?: Record<string, unknown> }).__env__;
  const candidate = env?.[name] as Partial<Limiter> | undefined;
  return typeof candidate?.limit === "function" ? (candidate as Limiter) : undefined;
}

/** True when this request is within the limit for `key`; every call counts as one request. */
export async function allowRequest(rule: RateLimit, key: string, now = Date.now()) {
  const limiter = bindingFor(rule.binding);
  if (limiter) {
    try {
      return (await limiter.limit({ key })).success;
    } catch {
      // A failing binding should not open the door: fall back to this isolate's own counter.
    }
  }
  return allowLocally(rule, key, now);
}

/** Test hook: forget the in-memory counters. */
export function resetLocalRateLimits() {
  local.clear();
}

/** The limits used by username sign-up and sign-in. Each must match wrangler.production.jsonc. */
export const AUTH_LIMITS = {
  /** Sign-ups from one IP address. */
  signupPerIp: { binding: "SIGNUP_IP_LIMITER", limit: 3, period: 60 },
  /** Sign-ups across the whole site, a backstop against floods from many addresses. */
  signupTotal: { binding: "SIGNUP_TOTAL_LIMITER", limit: 20, period: 60 },
  /**
   * Sign-in attempts from one IP address. Kept below the share of Supabase's per-IP sign-in
   * limit that one client could otherwise use up, since all sign-ins reach Supabase from the
   * Worker's addresses.
   */
  loginPerIp: { binding: "LOGIN_IP_LIMITER", limit: 5, period: 60 },
  /** Sign-in attempts for one username, from any address: slows password guessing. */
  loginPerAccount: { binding: "LOGIN_ACCOUNT_LIMITER", limit: 5, period: 60 },
} as const satisfies Record<string, RateLimit>;

/** Limits on AI endpoints, on top of the monthly allowance. Each must match wrangler.production.jsonc. */
export const AI_LIMITS = {
  /** ACT and AP "Explain my mistake" requests from one account. */
  trackTutor: { binding: "TRACK_TUTOR_LIMITER", limit: 6, period: 60 },
  /** AP free-response grading requests from one account. */
  apGrader: { binding: "AP_GRADER_LIMITER", limit: 4, period: 60 },
} as const satisfies Record<string, RateLimit>;
