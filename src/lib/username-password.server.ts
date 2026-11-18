import { createClient } from "@supabase/supabase-js";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import { getPublicSupabaseConfig } from "@/integrations/supabase/client";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { UsernamePasswordRequest } from "./username-password.functions";

const signupBudget = new Map<string, number>();
const windowMs = 10 * 60 * 1000;
let resetsAt = 0;
let signupCount = 0;

function allowSignup(address: string, now: number) {
  if (now >= resetsAt) {
    resetsAt = now + windowMs;
    signupBudget.clear();
    signupCount = 0;
  }
  const count = signupBudget.get(address) ?? 0;
  if (count >= 12 || signupCount >= 120) return false;
  signupBudget.set(address, count + 1);
  signupCount += 1;
  return true;
}

export async function authenticateUsername(data: UsernamePasswordRequest) {
  const request = getRequest();
  setResponseHeader("Cache-Control", "no-store");
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return { error: "Open Preplira to continue." };
  }

  const secret = process.env["PREPLIRA_USERNAME_NAMESPACE"];
  const { url, publishableKey } = getPublicSupabaseConfig();
  if (!secret || !url || !publishableKey) {
    return { error: "Username sign-in is temporarily unavailable." };
  }

  const username = data.username.toLowerCase();
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(username));
  const privateId = Array.from(new Uint8Array(signature), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  // Undeliverable, server-only account identifier. A username never claims a real email.
  const email = `${privateId}@accounts.preplira.invalid`;

  if (data.mode === "signup") {
    if (!allowSignup(request.headers.get("cf-connecting-ip") ?? "shared", Date.now())) {
      return { error: "Too many signup attempts. Try again in a few minutes." };
    }
    const { error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: data.password,
      email_confirm: true,
      app_metadata: { preplira_username_only: true },
      user_metadata: {
        username,
        full_name: data.displayName,
        country: data.country,
        account_type: data.accountType,
      },
    });
    if (error) {
      if (error.code === "email_exists" || error.code === "user_already_exists") {
        return { error: "That username is taken. Pick another or log in to your account." };
      }
      if (error.code === "weak_password") return { error: error.message };
      return { error: "Could not create your account. Try again." };
    }
  }

  const auth = createClient(url, publishableKey, {
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (
          publishableKey.startsWith("sb_publishable_") &&
          headers.get("Authorization") === `Bearer ${publishableKey}`
        ) {
          headers.delete("Authorization");
        }
        return fetch(input, { ...init, headers });
      },
    },
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  }).auth;
  const { data: signedIn, error } = await auth.signInWithPassword({
    email,
    password: data.password,
  });
  if (!signedIn.session || signedIn.user?.app_metadata?.["preplira_username_only"] !== true) {
    if (data.mode === "signup") {
      return { error: "Your account was created. Log in with your username and password." };
    }
    if (error?.status === 429) return { error: "Too many sign-in attempts. Try again later." };
    return { error: "Your username or password was incorrect." };
  }
  return {
    session: {
      access_token: signedIn.session.access_token,
      refresh_token: signedIn.session.refresh_token,
    },
  };
}
