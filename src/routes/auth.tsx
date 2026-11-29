import { useServerFn } from "@tanstack/react-start";
import { usernamePassword } from "@/lib/username-password.functions";
import { WelcomeTour } from "@/components/WelcomeTour";
import { PolicyLinks } from "@/components/PolicyLinks";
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

function rememberSignIn(accountType: "student" | "teacher", returnTo?: string) {
  try {
    window.sessionStorage.setItem("lab-account-type", accountType);
    if (returnTo) window.sessionStorage.setItem("lab-auth-return-to", returnTo);
    else window.sessionStorage.removeItem("lab-auth-return-to");
  } catch {
    // The Supabase session can still be used when per-tab storage is unavailable.
  }
}

function enterPreplira(destination: string) {
  try {
    window.sessionStorage.removeItem("lab-account-type");
    window.sessionStorage.removeItem("lab-auth-return-to");
  } catch {}
  window.location.replace(destination);
}

function isSamePasswordError(error: { code?: string | undefined; message: string }) {
  return error.code === "same_password" || /different from the old password/i.test(error.message);
}

function authErrorMessage(error: unknown, fallback: string) {
  if (
    error &&
    typeof error === "object" &&
    "code" in error &&
    error.code === "email_not_confirmed"
  ) {
    return "Verify your email with Email code first. Then you can use your password to log in.";
  }
  if (!(error instanceof Error)) return fallback;
  if (
    /email (address )?not authorized|email rate limit|over_email_send_rate_limit/i.test(
      error.message,
    )
  )
    return `${error.message}. Try Google sign-in or your existing password while email delivery is unavailable.`;
  return error.message;
}

type EmailWait = { until: number; estimated: boolean; address?: string };

function emailWaitFromError(error: unknown, address: string, now: number): EmailWait | null {
  if (!error || typeof error !== "object") return null;
  const message = "message" in error && typeof error.message === "string" ? error.message : "";
  const code = "code" in error ? error.code : undefined;
  const secondsMatch = message.match(/(?:after|in|wait)\s+(\d+)\s+seconds?\b/i);
  const seconds = Number(secondsMatch?.[1]);
  if (seconds > 0 && Number.isSafeInteger(seconds)) {
    return { until: now + seconds * 1000, estimated: false, address };
  }
  if (code === "over_email_send_rate_limit" || /email.*rate limit|too many emails/i.test(message)) {
    return { until: now + 60 * 60 * 1000, estimated: true };
  }
  if (code === "over_request_rate_limit" || ("status" in error && error.status === 429)) {
    return { until: now + 5 * 60 * 1000, estimated: true };
  }
  return null;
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
  const signInByUsername = useServerFn(usernamePassword);
  const [accountType, setAccountType] = useState<"student" | "teacher">("student");
  const { user, loading } = useAuth();
  const hasUsername = typeof user?.user_metadata["username"] === "string";
  const [arrival, setArrival] = useState<{ destination: string; teacher: boolean } | null>(null);
  const [username, setUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [loginName, setLoginName] = useState("");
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
  const [emailWait, setEmailWait] = useState<EmailWait | null>(null);
  const isSendingEmail = !codeEmail && method === "code";
  const emailAddress = codeEmail ?? email.trim().toLowerCase();
  const activeWait =
    (codeEmail || isSendingEmail) && (!emailWait?.address || emailWait.address === emailAddress)
      ? emailWait
      : null;
  const waitSeconds = activeWait ? Math.max(0, Math.ceil((activeWait.until - now) / 1000)) : 0;
  const sendBlocked = waitSeconds > 0 && !activeWait?.estimated;
  const resendSeconds = Math.max(0, Math.ceil((resendAt - now) / 1000));
  const needsClock = waitSeconds > 0 || Boolean(codeEmail && resendSeconds > 0);

  useEffect(() => {
    if (!needsClock) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [needsClock]);

  function handleEmailSendError(error: unknown, fallback: string) {
    const currentTime = Date.now();
    const wait = emailWaitFromError(error, emailAddress, currentTime);
    if (wait) {
      setNow(currentTime);
      setEmailWait(wait);
      return;
    }
    setError(authErrorMessage(error, fallback));
  }
  useEffect(() => {
    const url = new URL(window.location.href);
    const hash = new URLSearchParams(url.hash.slice(1));
    const code = url.searchParams.get("error_code") ?? hash.get("error_code");
    const error = url.searchParams.get("error") ?? hash.get("error");
    if (!code && !error) return;
    setError(
      code === "otp_expired"
        ? "This email link expired. Request a new code or try Google sign-in."
        : "Sign-in was interrupted. Try Google again or choose an email sign-in method.",
    );
    for (const key of ["error", "error_code", "error_description"]) url.searchParams.delete(key);
    if (hash.has("error") || hash.has("error_code")) url.hash = "";
    window.history.replaceState(window.history.state, "", url);
  }, []);

  useEffect(() => {
    if (loading || !user || !hasUsername || arrival) return;
    let cancelled = false;
    async function finishSignIn() {
      let pendingType: string | null = null;
      let pendingReturn: string | undefined;
      try {
        pendingType = window.sessionStorage.getItem("lab-account-type");
        pendingReturn = safeReturnTo(window.sessionStorage.getItem("lab-auth-return-to"));
      } catch {}
      const savedType = user!.user_metadata?.["account_type"];
      const chosenType =
        savedType === "teacher" || savedType === "student"
          ? savedType
          : pendingType === "teacher"
            ? "teacher"
            : pendingType === "student"
              ? "student"
              : accountType;
      let verifiedRole: unknown;
      try {
        const result = await (supabase as unknown as SupabaseClient).rpc("claim_account_type", {
          _account_type: chosenType,
        });
        verifiedRole = result.error ? null : result.data;
      } catch {
        verifiedRole = null;
      }
      if (!cancelled) {
        const teacher = verifiedRole === "teacher";
        const destination =
          search.returnTo ?? pendingReturn ?? (teacher ? "/teacher" : "/dashboard");
        if (user!.user_metadata["preplira_welcome_done"]) enterPreplira(destination);
        else setArrival({ destination, teacher });
      }
    }
    void finishSignIn().catch(() => {
      if (!cancelled) setError("Could not finish signing in. Please try again.");
    });
    return () => {
      cancelled = true;
    };
  }, [loading, user, hasUsername, accountType, search.returnTo, arrival]);

  async function saveUsername(event: React.FormEvent) {
    event.preventDefault();
    if (!user) return;
    const name = username.trim();
    if (!/^[A-Za-z0-9._]{3,20}$/.test(name)) return;
    setError(null);
    setBusy(true);
    try {
      await supabase.from("profiles").update({ display_name: name }).eq("id", user.id);
      let { error: problem } = await supabase.auth.updateUser({
        data: { username: name },
        ...(user.email_confirmed_at && newPassword ? { password: newPassword } : {}),
      });
      // The password is optional, so re-entering the current one must not block the username.
      if (problem && isSamePasswordError(problem)) {
        ({ error: problem } = await supabase.auth.updateUser({ data: { username: name } }));
      }
      if (problem) throw problem;
    } catch (problem) {
      setError(authErrorMessage(problem, "Your username could not be saved. Try again."));
    } finally {
      setBusy(false);
    }
  }

  const emailRedirectTo = () => `${window.location.origin}/auth`;
  const signupDetails = () => ({
    full_name: displayName.trim(),
    country: country.trim(),
    account_type: accountType,
  });

  function showCodeEntry(address: string) {
    setEmailWait(null);
    setCodeEmail(address);
    setCode("");
    const sentAt = Date.now();
    setNow(sentAt);
    setResendAt(sentAt + 60000);
    setNotice("Check your inbox and spam folder, then enter the verification code here.");
  }

  async function sendCode() {
    const address = codeEmail ?? email.trim().toLowerCase();
    const { error: sendError } = await supabase.auth.signInWithOtp({
      email: address,
      options: {
        shouldCreateUser: mode === "signup",
        emailRedirectTo: emailRedirectTo(),
        ...(mode === "signup" ? { data: signupDetails() } : {}),
      },
    });
    if (sendError) throw sendError;
    showCodeEntry(address);
  }
  async function resendCode() {
    if (busy || resendSeconds > 0 || sendBlocked) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await sendCode();
    } catch (err) {
      handleEmailSendError(err, "Could not send a new code. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || (isSendingEmail && sendBlocked)) return;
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
      rememberSignIn(accountType, search.returnTo);
      if (codeEmail) {
        const { error: verifyError } = await supabase.auth.verifyOtp({
          email: codeEmail,
          token: code.trim(),
          type: "email",
        });
        if (verifyError) throw verifyError;
        return;
      }
      if (method === "code") {
        await sendCode();
        return;
      }

      const identifier = loginName.trim();
      if (mode === "login" && identifier.includes("@")) {
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email: identifier.toLowerCase(),
          password,
        });
        if (loginError) throw loginError;
        return;
      }

      if (!/^[A-Za-z0-9._]{3,20}$/.test(identifier)) {
        setError("Enter a username with 3–20 letters, numbers, dots, or underscores.");
        return;
      }

      const credentials = { username: identifier, password };
      const result = await signInByUsername({
        data:
          mode === "signup"
            ? { mode, ...credentials, displayName, country, accountType }
            : { mode, ...credentials },
      });
      if (result.error || !result.session) {
        setError(result.error ?? "Could not start your session. Try logging in.");
        return;
      }
      const { error: sessionError } = await supabase.auth.setSession(result.session);
      if (sessionError) throw sessionError;
      setPassword("");
    } catch (err) {
      if (isSendingEmail) handleEmailSendError(err, "Could not send a code. Try again.");
      else setError(authErrorMessage(err, "Could not sign in. Try again."));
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
      rememberSignIn(accountType, search.returnTo);
      const { error: signInError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth`,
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

  if (user && arrival)
    return (
      <main className="min-h-screen bg-paper">
        <WelcomeTour teacher={arrival.teacher} onDone={() => enterPreplira(arrival.destination)} />
      </main>
    );

  if (user && hasUsername)
    return (
      <main className="grid min-h-screen place-items-center bg-paper px-5 text-ink">
        <p role="status">{error ?? "Opening Preplira…"}</p>
      </main>
    );

  if (user && !hasUsername)
    return (
      <main className="grid min-h-screen place-items-center bg-paper px-5 text-ink">
        <form className="teacher-panel grid w-full max-w-md gap-4" onSubmit={saveUsername}>
          <h1 className="font-display text-3xl font-semibold">Choose a username</h1>
          <p className="text-sm text-muted-foreground">
            This is the name people will see in games and on leaderboards.
          </p>
          <label className="grid gap-1 text-sm font-semibold">
            Username
            <input
              className="lab-input"
              autoComplete="username"
              autoCapitalize="off"
              required
              minLength={3}
              maxLength={20}
              pattern="[A-Za-z0-9._]{3,20}"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
          <p className="text-xs text-muted-foreground">
            Use 3–20 letters, numbers, periods, or underscores.
          </p>
          {error && (
            <p role="alert" className="text-sm text-tomato">
              {error}
            </p>
          )}
          {user.email_confirmed_at && !(mode === "signup" && method === "password") && (
            <label className="grid gap-1 text-sm font-semibold">
              Set a password (optional)
              <input
                type="password"
                className="lab-input"
                autoComplete="new-password"
                minLength={6}
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
              />
              <span className="text-xs font-normal text-muted-foreground">
                Use at least 6 characters to log in with a password next time.
              </span>
            </label>
          )}
          <button className="lab-button" disabled={busy}>
            {busy ? "Saving…" : "Save and continue"}
          </button>
        </form>
      </main>
    );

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
              : "Create an account with an email code, a password, or Google."}
          </p>

          {!codeEmail && (
            <p className="mt-3 text-sm text-muted-foreground">
              {mode === "login" ? "New here? " : "Already have an account? "}
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setMethod("code");
                  setPassword("");
                  setError(null);
                  setNotice(null);
                }}
                className="font-semibold text-tomato hover:underline"
              >
                {mode === "login" ? "Create an account" : "Log in"}
              </button>
            </p>
          )}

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
              <div
                className="mb-5 grid grid-cols-2 gap-2"
                aria-label={mode === "signup" ? "Signup method" : "Sign-in method"}
              >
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
                  {method === "code" ? (
                    <label className="grid gap-1.5 text-sm font-medium">
                      Email
                      <input
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="lab-input"
                        placeholder="you@gmail.com"
                      />
                    </label>
                  ) : (
                    <label className="grid gap-1.5 text-sm font-medium">
                      {mode === "signup" ? "Username" : "Username or email"}
                      <input
                        type="text"
                        autoComplete="username"
                        autoCapitalize="none"
                        required
                        pattern={mode === "signup" ? "[A-Za-z0-9._]{3,20}" : undefined}
                        maxLength={mode === "signup" ? 20 : 254}
                        value={loginName}
                        onChange={(event) => setLoginName(event.target.value)}
                        className="lab-input"
                        placeholder={
                          mode === "signup" ? "e.g. satlearner" : "Your username or email"
                        }
                      />
                    </label>
                  )}
                  {method === "password" && (
                    <label className="grid gap-1.5 text-sm font-medium">
                      Password
                      <input
                        type="password"
                        required
                        autoComplete={mode === "signup" ? "new-password" : "current-password"}
                        minLength={mode === "signup" ? 8 : undefined}
                        maxLength={mode === "signup" ? 128 : undefined}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="rounded-xl border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-tomato"
                        placeholder="••••••••"
                      />
                      {mode === "signup" && (
                        <span className="text-xs font-normal text-muted-foreground">
                          Use at least 8 characters. Save your password somewhere safe.
                          Username-only accounts have no email reset.
                        </span>
                      )}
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
            {activeWait && (
              <div role="alert" className="rounded-xl border border-line px-4 py-3 text-sm">
                <p className="font-semibold">Email rate limit reached</p>
                {waitSeconds > 0 ? (
                  <p className="mt-1">
                    {activeWait.estimated ? "Suggested retry in " : "Try again in "}
                    <span role="timer" aria-live="off" className="font-mono tabular-nums">
                      {Math.floor(waitSeconds / 60)}:{String(waitSeconds % 60).padStart(2, "0")}
                    </span>
                    {activeWait.estimated && ". Supabase hasn’t provided an exact reset time."}
                  </p>
                ) : (
                  <p className="mt-1">You can try sending an email again.</p>
                )}
                <p className="mt-2 text-muted-foreground">
                  {codeEmail
                    ? "If you already received a code, you can still enter it."
                    : "You can use Google or an existing verified password while you wait."}
                </p>
              </div>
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
              disabled={busy || (isSendingEmail && sendBlocked)}
              className="rounded-full bg-tomato px-4 py-3 text-sm font-semibold text-tomato-ink transition-colors hover:bg-ink disabled:opacity-60"
            >
              {busy
                ? "One moment…"
                : codeEmail
                  ? "Verify code and continue"
                  : method === "code"
                    ? "Send code to email"
                    : mode === "login"
                      ? "Log in"
                      : "Sign up with password"}
            </button>
          </form>

          {codeEmail && (
            <div className="mt-4 flex flex-wrap justify-between gap-3 text-sm">
              <button
                type="button"
                disabled={busy || resendSeconds > 0 || sendBlocked}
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
          <div className="mt-6 text-sm text-muted-foreground">
            <PolicyLinks />
          </div>
        </div>
      </div>
    </div>
  );
}
