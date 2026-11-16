import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import type { SupabaseClient } from "@supabase/supabase-js";

function safeReturnTo(value: unknown): string | undefined {
  return typeof value === "string" && /^\/(?!\/)[A-Za-z0-9/_?&=.%#-]*$/.test(value)
    ? value
    : undefined;
}

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    returnTo: safeReturnTo(search["returnTo"]),
  }),
  head: () => ({
    meta: [
      { title: "Log in — Preplira" },
      {
        name: "description",
        content: "Log in or create an account to save your SAT Reading & Writing progress.",
      },
      { property: "og:title", content: "Log in — Preplira" },
      {
        property: "og:description",
        content: "Log in or create an account to save your SAT Reading & Writing progress.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

export function AuthPage() {
  const search = Route.useSearch();
  const [accountType, setAccountType] = useState<"student" | "teacher">("student");
  const returnTo = search.returnTo ?? (accountType === "teacher" ? "/teacher" : "/dashboard");
  const { user, loading } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [method, setMethod] = useState<"code" | "password">("code");
  const [codeEmail, setCodeEmail] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [resendAt, setResendAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const resendSeconds = Math.max(0, Math.ceil((resendAt - now) / 1000));

  useEffect(() => {
    if (!codeEmail) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [codeEmail]);

  useEffect(() => {
    if (loading || !user) return;
    let cancelled = false;
    async function finishSignIn() {
      const pendingType = window.sessionStorage.getItem("lab-account-type");
      const savedType = user!.user_metadata?.["account_type"];
      const chosenType =
        savedType === "teacher" || savedType === "student"
          ? savedType
          : pendingType === "teacher"
            ? "teacher"
            : pendingType === "student"
              ? "student"
              : accountType;
      if (!savedType && pendingType) {
        const { error: saveError } = await supabase.auth.updateUser({
          data: { account_type: chosenType },
        });
        if (saveError) {
          if (!cancelled)
            setError("You signed in, but your account type could not be saved. Please try again.");
          return;
        }
      }
      const roleResult = await (supabase as unknown as SupabaseClient).rpc("claim_account_type", {
        _account_type: chosenType,
      });
      if (roleResult.error) {
        if (!cancelled)
          setError("Your account access could not be checked. Please contact the site owner.");
        return;
      }
      if (!cancelled) {
        window.sessionStorage.removeItem("lab-account-type");
        window.location.replace(
          search.returnTo ?? (roleResult.data === "teacher" ? "/teacher" : "/dashboard"),
        );
      }
    }
    void finishSignIn().catch(() => {
      if (!cancelled) setError("Could not finish signing in. Please try again.");
    });
    return () => {
      cancelled = true;
    };
  }, [loading, user, accountType, search.returnTo]);

  async function sendCode() {
    const address = codeEmail ?? email.trim();
    const { error: sendError } = await supabase.auth.signInWithOtp({
      email: address,
      options: {
        shouldCreateUser: mode === "signup",
        ...(mode === "signup"
          ? {
              data: {
                full_name: displayName.trim(),
                country: country.trim(),
                account_type: accountType,
              },
            }
          : {}),
      },
    });
    if (sendError) throw sendError;
    setCodeEmail(address);
    setCode("");
    const sentAt = Date.now();
    setNow(sentAt);
    setResendAt(sentAt + 60000);
    setNotice("Check your inbox and spam folder for your sign-in code.");
  }

  async function resendCode() {
    if (busy || resendSeconds > 0) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await sendCode();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send a new code. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!isSupabaseConfigured()) {
      setError(
        "Email sign-in is not available in this preview yet. Please try again once the site is connected.",
      );
      return;
    }
    setNotice(null);
    setBusy(true);
    try {
      window.sessionStorage.setItem("lab-account-type", accountType);
      if (method === "code") {
        if (codeEmail) {
          const { error: verifyError } = await supabase.auth.verifyOtp({
            email: codeEmail,
            token: code.trim(),
            type: "email",
          });
          if (verifyError) throw verifyError;
        } else {
          await sendCode();
        }
        return;
      }
      if (mode === "signup") {
        const { data, error: err } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: displayName.trim(),
              country: country.trim(),
              account_type: accountType,
            },
            emailRedirectTo: `${window.location.origin}/auth?returnTo=${encodeURIComponent(returnTo)}`,
          },
        });
        if (err) throw err;
        if (!data.session) {
          setNotice(
            "Check your email to confirm your account. After confirming, log in and you'll return to where you left off.",
          );
        }
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) throw err;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    if (busy) return;
    setError(null);
    setNotice(null);
    if (!isSupabaseConfigured()) {
      setError(
        "Google sign-in is not available in this preview yet. Please try again once the site is connected.",
      );
      return;
    }
    setBusy(true);
    try {
      window.sessionStorage.setItem("lab-account-type", accountType);
      const { error: signInError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth?returnTo=${encodeURIComponent(returnTo)}`,
          scopes: "openid email profile",
          queryParams: { prompt: "select_account" },
        },
      });
      if (signInError) throw signInError;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not open Google sign-in. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6 py-10 font-body text-ink">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-3">
          <img src="/preplira-logo.png" alt="" className="size-12 rounded-full object-cover" />
          <span className="font-display text-xl font-semibold tracking-tight">Preplira</span>
        </Link>

        <div className="rounded-[24px] bg-paper p-8 outline-1 -outline-offset-1 outline-ink/10">
          <h1 className="font-display text-3xl font-bold tracking-tight">
            {codeEmail
              ? "Check your email"
              : mode === "login"
                ? "Welcome back"
                : "Create your account"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "login"
              ? "Log in to sync your practice results and progress."
              : "Sign up to keep your study progress across devices."}
          </p>

          <fieldset disabled={busy || Boolean(codeEmail)} className="mt-6">
            <legend className="text-sm font-medium">Account type</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {(["student", "teacher"] as const).map((type) => (
                <label
                  key={type}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold ${accountType === type ? "border-tomato bg-tomato/10" : "border-line"}`}
                >
                  <input
                    type="radio"
                    name="accountType"
                    value={type}
                    checked={accountType === type}
                    onChange={() => setAccountType(type)}
                    className="accent-tomato"
                  />
                  {type === "student" ? "Student" : "Teacher"}
                </label>
              ))}
            </div>
          </fieldset>

          {!codeEmail && (
            <>
              <button
                type="button"
                disabled={busy}
                onClick={handleGoogle}
                className="mt-6 w-full rounded-full border border-ink px-4 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper disabled:opacity-60"
              >
                Continue with Google
              </button>

              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-line" />
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                  or
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <div className="mb-5 grid grid-cols-2 gap-2" aria-label="Sign-in method">
                {(["code", "password"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    disabled={busy}
                    aria-pressed={method === value}
                    onClick={() => {
                      setMethod(value);
                      setError(null);
                      setNotice(null);
                    }}
                    className={`rounded-full px-3 py-2 text-sm font-semibold ${method === value ? "bg-ink text-paper" : "border border-line"}`}
                  >
                    {value === "code" ? "Email code" : "Password"}
                  </button>
                ))}
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="grid gap-4">
            <fieldset disabled={busy} className="grid gap-4">
              {codeEmail ? (
                <>
                  <p className="text-sm text-muted-foreground">
                    Enter the code sent to{" "}
                    <strong className="break-all text-ink">{codeEmail}</strong>.
                  </p>
                  <label className="grid gap-1.5 text-sm font-medium">
                    Verification code
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      required
                      pattern="[0-9]{6,8}"
                      minLength={6}
                      maxLength={8}
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                      className="rounded-xl border border-line bg-paper px-4 py-3 font-mono text-xl tracking-[0.25em] outline-none focus:border-tomato"
                      placeholder="Enter your code"
                    />
                  </label>
                </>
              ) : (
                <>
                  {mode === "signup" && (
                    <>
                      <label className="grid gap-1.5 text-sm font-medium">
                        Name
                        <input
                          type="text"
                          required
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="rounded-xl border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-tomato"
                          placeholder="Your name"
                        />
                      </label>
                      <label className="grid gap-1.5 text-sm font-medium">
                        Country
                        <input
                          type="text"
                          required
                          maxLength={60}
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="rounded-xl border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-tomato"
                          placeholder="e.g. Saudi Arabia"
                        />
                        <span className="text-xs font-normal text-muted-foreground">
                          Used only to place you on the local leaderboard.
                        </span>
                      </label>
                    </>
                  )}
                  <label className="grid gap-1.5 text-sm font-medium">
                    Email
                    <input
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="rounded-xl border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-tomato"
                      placeholder="you@gmail.com"
                    />
                    {method === "code" && (
                      <span className="text-xs font-normal text-muted-foreground">
                        Use Gmail or any other email. We'll send you a one-time code.
                      </span>
                    )}
                  </label>
                  {method === "password" && (
                    <label className="grid gap-1.5 text-sm font-medium">
                      Password
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="rounded-xl border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-tomato"
                        placeholder="••••••••"
                      />
                    </label>
                  )}
                </>
              )}
            </fieldset>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-tomato/10 px-4 py-2.5 text-sm font-medium text-tomato"
              >
                {error}
              </p>
            )}
            {notice && (
              <p
                role="status"
                className="rounded-xl bg-moss/10 px-4 py-2.5 text-sm font-medium text-moss"
              >
                {notice}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-tomato px-4 py-3 text-sm font-semibold text-tomato-ink transition-colors hover:bg-ink disabled:opacity-60"
            >
              {busy
                ? "One moment…"
                : method === "code"
                  ? codeEmail
                    ? "Verify code and continue"
                    : "Send code to email"
                  : mode === "login"
                    ? "Log in"
                    : "Sign up"}
            </button>
          </form>

          {codeEmail && (
            <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm">
              <button
                type="button"
                disabled={busy || resendSeconds > 0}
                onClick={resendCode}
                className="font-semibold text-tomato disabled:opacity-50"
              >
                {resendSeconds > 0 ? `Resend code in ${resendSeconds}s` : "Resend code"}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setCodeEmail(null);
                  setCode("");
                  setError(null);
                  setNotice(null);
                }}
                className="font-semibold underline"
              >
                Change email
              </button>
            </div>
          )}

          {!codeEmail && (
            <p className="mt-6 text-center text-sm text-muted-foreground">
              {mode === "login" ? "New here? " : "Already have an account? "}
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setError(null);
                  setNotice(null);
                }}
                className="font-semibold text-tomato hover:underline"
              >
                {mode === "login" ? "Create an account" : "Log in"}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
