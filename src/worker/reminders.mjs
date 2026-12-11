// Evening streak reminders, run by the Cloudflare cron trigger. Plain JavaScript: the build copies
// this file next to the Worker entry (scripts/prepare-sites-build.mjs).
// The push carries no data, so public/reminder-sw.js decides what the notification says.

export const VAPID_PUBLIC_KEY =
  "BFFYr8JTlVdRFyiJ6RV8klUnH9PPQ8i7QU29-4-AfZuN_lWOYxA4MBchBrtWZeDt-NPd7EChXr_z0HsaXM-uT4E";
const CONTACT = "mailto:preplirasat@gmail.com";
// A Worker may make 50 outgoing requests per run; the cron runs several times each evening.
const BATCH = 20;
const PUSH_HOSTS = [
  "fcm.googleapis.com",
  "push.services.mozilla.com",
  "push.apple.com",
  "notify.windows.com",
];

export function isPushEndpoint(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      !url.port &&
      PUSH_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))
    );
  } catch {
    return false;
  }
}

const encode = (bytes) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
const encodeJson = (value) => encode(new TextEncoder().encode(JSON.stringify(value)));
// Secrets pasted into Cloudflare can carry a byte-order mark.
const clean = (value) => (value ?? "").replace(/^﻿/, "").trim();

export async function vapidHeader(endpoint, jwk, now = Date.now()) {
  const key = await crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const body = `${encodeJson({ typ: "JWT", alg: "ES256" })}.${encodeJson({
    aud: new URL(endpoint).origin,
    exp: Math.floor(now / 1000) + 12 * 3600,
    sub: CONTACT,
  })}`;
  const signature = await crypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    new TextEncoder().encode(body),
  );
  return `vapid t=${body}.${encode(signature)}, k=${VAPID_PUBLIC_KEY}`;
}

export async function sendStreakReminders(env, request = fetch) {
  const url = clean(env.SUPABASE_URL);
  const secret = clean(env.SUPABASE_SERVICE_ROLE_KEY);
  const vapid = clean(env.VAPID_PRIVATE_JWK);
  if (!url || !secret || !vapid) {
    console.warn("Streak reminders are not configured.");
    return { sent: 0, removed: 0 };
  }
  const jwk = JSON.parse(vapid);
  const database = { apikey: secret, authorization: `Bearer ${secret}` };
  const claimed = await request(`${url}/rest/v1/rpc/claim_streak_reminders`, {
    method: "POST",
    headers: { ...database, "content-type": "application/json" },
    body: JSON.stringify({ _limit: BATCH }),
  });
  if (!claimed.ok) {
    console.error(`Streak reminders: database returned ${claimed.status}`);
    return { sent: 0, removed: 0 };
  }
  let sent = 0;
  let removed = 0;
  for (const { endpoint } of await claimed.json()) {
    if (!isPushEndpoint(endpoint)) continue;
    try {
      const response = await request(endpoint, {
        method: "POST",
        headers: { authorization: await vapidHeader(endpoint, jwk), ttl: "14400" },
      });
      if (response.ok) sent++;
      // The student turned notifications off or reinstalled the browser.
      else if (response.status === 404 || response.status === 410) {
        await request(
          `${url}/rest/v1/push_subscriptions?endpoint=eq.${encodeURIComponent(endpoint)}`,
          { method: "DELETE", headers: database },
        );
        removed++;
      } else console.warn(`Streak reminders: push service returned ${response.status}`);
    } catch {
      console.warn("Streak reminders: one notification could not be sent.");
    }
  }
  return { sent, removed };
}
