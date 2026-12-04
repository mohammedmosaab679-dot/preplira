import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { AuthPage } from "@/components/pages/AuthPage";

const auth = vi.hoisted(() => ({
  configured: true,
  user: null as { id: string; user_metadata: Record<string, unknown> } | null,
  signInWithOtp: vi.fn(),
  verifyOtp: vi.fn(),
  updateUser: vi.fn(),
  claimRole: vi.fn(),
  signInWithOAuth: vi.fn(),
  signInWithPassword: vi.fn(),
  usernamePassword: vi.fn(),
  setSession: vi.fn(),
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => auth.usernamePassword }));
vi.mock("@/lib/username-password.functions", () => ({ usernamePassword: vi.fn() }));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user: auth.user, loading: false }) }));
vi.mock("@/integrations/supabase/client", () => ({
  isSupabaseConfigured: () => auth.configured,
  supabase: {
    auth,
    rpc: auth.claimRole,
    from: () => ({ update: () => ({ eq: async () => ({ error: null }) }) }),
  },
}));
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => () => ({ useSearch: () => ({}) }),
  getRouteApi: () => ({ useSearch: () => ({}) }),
  Link: ({ to, children, ...props }: { to: string; children: ReactNode }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

beforeEach(() => {
  auth.configured = true;
  auth.user = null;
  auth.signInWithOtp.mockResolvedValue({ error: null });
  auth.signInWithPassword.mockResolvedValue({ error: null });
  auth.usernamePassword.mockResolvedValue({
    session: { access_token: "test-access", refresh_token: "test-refresh" },
  });
  auth.setSession.mockResolvedValue({ error: null });
  auth.verifyOtp.mockResolvedValue({ error: new Error("Code expired. Request a new code.") });
  auth.signInWithOAuth.mockResolvedValue({
    data: { url: "https://example.test/oauth" },
    error: null,
  });
});

describe("Google sign-in", () => {
  it.each(["Student", "Teacher"])(
    "uses Supabase and remembers the selected %s role",
    async (role) => {
      render(<AuthPage />);
      fireEvent.click(screen.getByLabelText(role));
      fireEvent.click(screen.getByRole("button", { name: "Continue with Google" }));
      await waitFor(() =>
        expect(auth.signInWithOAuth).toHaveBeenCalledWith({
          provider: "google",
          options: {
            redirectTo: `${window.location.origin}/auth`,
            scopes: "openid email profile",
            queryParams: { prompt: "select_account" },
          },
        }),
      );
      expect(sessionStorage.getItem("lab-account-type")).toBe(role.toLowerCase());
    },
  );

  it("shows provider errors and lets the user try again", async () => {
    auth.signInWithOAuth.mockResolvedValue({
      data: null,
      error: new Error("Google provider is not enabled"),
    });
    render(<AuthPage />);
    fireEvent.click(screen.getByRole("button", { name: "Continue with Google" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Google provider is not enabled");
    expect(screen.getByRole("button", { name: "Continue with Google" })).toBeEnabled();
  });

  it("handles a failed connection without leaving sign-in disabled", async () => {
    auth.signInWithOAuth.mockRejectedValue(new Error("Could not reach Google sign-in"));
    render(<AuthPage />);
    fireEvent.click(screen.getByRole("button", { name: "Continue with Google" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not reach Google sign-in");
    expect(screen.getByRole("button", { name: "Continue with Google" })).toBeEnabled();
  });

  it("does not start OAuth without a configured project", async () => {
    auth.configured = false;
    render(<AuthPage />);
    fireEvent.click(screen.getByRole("button", { name: "Continue with Google" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("not available in this preview");
    expect(auth.signInWithOAuth).not.toHaveBeenCalled();
  });

  it("shows an actionable error when an expired email link returns to the site", async () => {
    window.history.replaceState(null, "", "/auth#error_code=otp_expired");
    try {
      render(<AuthPage />);
      expect(await screen.findByRole("alert")).toHaveTextContent("This email link expired");
      expect(window.location.hash).toBe("");
    } finally {
      window.history.replaceState(null, "", "/");
    }
  });
});

it("prompts a signed-in user who has not set a username", () => {
  auth.user = { id: "learner", user_metadata: {} };
  render(<AuthPage />);
  expect(screen.getByRole("heading", { name: "Choose a username" })).toBeVisible();
  expect(screen.getByLabelText("Username")).toBeVisible();
});

it("saves the username when the optional password matches the current one", async () => {
  auth.user = {
    id: "learner",
    email_confirmed_at: "2026-01-01T00:00:00Z",
    user_metadata: {},
  } as typeof auth.user;
  auth.updateUser
    .mockResolvedValueOnce({
      error: Object.assign(new Error("New password should be different from the old password."), {
        code: "same_password",
      }),
    })
    .mockResolvedValueOnce({ error: null });
  render(<AuthPage />);
  fireEvent.change(screen.getByLabelText("Username"), { target: { value: "learner_1" } });
  fireEvent.change(screen.getByLabelText(/Set a password/), { target: { value: "same-pass" } });
  fireEvent.click(screen.getByRole("button", { name: "Save and continue" }));
  await waitFor(() => expect(auth.updateUser).toHaveBeenCalledTimes(2));
  expect(auth.updateUser).toHaveBeenLastCalledWith({ data: { username: "learner_1" } });
  expect(screen.queryByRole("alert")).toBeNull();
});

it.each([
  ["student", "Enter the arcade"],
  ["teacher", "Run your classroom"],
])("plays the welcome slideshow for a %s after username setup", async (role, heading) => {
  auth.user = { id: "learner", user_metadata: { username: "learner", account_type: role } };
  auth.claimRole.mockResolvedValue({ data: role, error: null });
  auth.updateUser.mockResolvedValue({ error: new Error("Network error") });
  render(<AuthPage />);

  const tour = await screen.findByRole("dialog", { name: "Welcome to Preplira" });
  expect(tour).toContainElement(
    screen.getByRole("heading", { name: "Everything you need for the SAT is here." }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Pause tour" }));
  expect(screen.getByRole("button", { name: "Play tour" })).toBeVisible();

  const seen: string[] = [];
  while (!screen.queryByRole("heading", { name: "Customize your experience" })) {
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    seen.push(screen.getAllByRole("heading", { level: 2 }).at(-1)!.textContent!.trim());
  }
  expect(seen).toContain("Build your skills");
  expect(seen).toContain(heading);
  if (role === "student") expect(seen).toContain("Unlock a Pro discount");
  expect(screen.queryByRole("button", { name: "Pause tour" })).toBeNull();

  fireEvent.keyDown(tour, { key: "ArrowLeft" });
  expect(screen.queryByRole("heading", { name: "Customize your experience" })).toBeNull();
  fireEvent.keyDown(tour, { key: "ArrowRight" });
  await waitFor(() => expect(document.querySelector(".cinema-scene.is-leaving")).toBeNull(), {
    timeout: 1500,
  });

  fireEvent.click(screen.getByRole("radio", { name: "Math" }));
  fireEvent.click(screen.getByRole("button", { name: "Save and enter Preplira" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Couldn’t save your focus");
  expect(auth.updateUser).toHaveBeenCalledWith({
    data: {
      preplira_welcome_done: true,
      preplira_section_tours: true,
      preplira_study_focus: "math",
    },
  });
});
it("does not auto-play the slideshow for reduced-motion users", async () => {
  const motion = vi
    .spyOn(window, "matchMedia")
    .mockReturnValue({ ...window.matchMedia(""), matches: true });
  auth.user = { id: "learner", user_metadata: { username: "learner", account_type: "student" } };
  auth.claimRole.mockResolvedValue({ data: "student", error: null });
  render(<AuthPage />);
  await screen.findByRole("dialog", { name: "Welcome to Preplira" });
  expect(screen.queryByRole("button", { name: "Pause tour" })).toBeNull();
  expect(screen.getByRole("button", { name: "Next" })).toBeVisible();
  motion.mockRestore();
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  window.sessionStorage.clear();
});

function enterEmail() {
  fireEvent.change(screen.getByLabelText(/^Email/), { target: { value: "learner@gmail.com" } });
}

describe("Email code sign-in", () => {
  it("requests a login code without silently creating an account and verifies against the sent address", async () => {
    render(<AuthPage />);
    enterEmail();
    fireEvent.click(screen.getByRole("button", { name: "Send code to email" }));
    await screen.findByLabelText("Verification code");
    expect(auth.signInWithOtp).toHaveBeenCalledWith({
      email: "learner@gmail.com",
      options: { shouldCreateUser: false, emailRedirectTo: `${window.location.origin}/auth` },
    });
    expect(screen.getByRole("button", { name: /Resend code in/ })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Verification code"), { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: "Verify code and continue" }));
    await waitFor(() =>
      expect(auth.verifyOtp).toHaveBeenCalledWith({
        email: "learner@gmail.com",
        token: "123456",
        type: "email",
      }),
    );
    expect(await screen.findByRole("alert")).toHaveTextContent("Code expired");
    expect(screen.getByLabelText("Verification code")).toBeVisible();
  });

  it.each(["Teacher", "Student"])(
    "includes the selected %s account type in new account metadata",
    async (role) => {
      render(<AuthPage />);
      fireEvent.click(screen.getByRole("button", { name: "Create an account" }));
      fireEvent.click(screen.getByLabelText(role));
      fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Sam" } });
      fireEvent.change(screen.getByLabelText(/^Country/), { target: { value: "Egypt" } });
      enterEmail();
      fireEvent.click(screen.getByRole("button", { name: "Send code to email" }));
      await screen.findByLabelText("Verification code");
      expect(auth.signInWithOtp).toHaveBeenCalledWith({
        email: "learner@gmail.com",
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${window.location.origin}/auth`,
          data: { full_name: "Sam", country: "Egypt", account_type: role.toLowerCase() },
        },
      });
    },
  );

  it("keeps the email editable when sending fails", async () => {
    auth.signInWithOtp.mockResolvedValue({ error: new Error("Email rate limit exceeded") });
    render(<AuthPage />);
    enterEmail();
    fireEvent.click(screen.getByRole("button", { name: "Send code to email" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Email rate limit");
    expect(screen.getByRole("timer")).toHaveTextContent("60:00");
    expect(screen.getByRole("alert")).toHaveTextContent("an exact reset time");
    expect(screen.queryByLabelText("Verification code")).not.toBeInTheDocument();
    expect(screen.getByLabelText(/^Email/)).toBeEnabled();
  });

  it("does not pretend to send a code when authentication is unconfigured", async () => {
    auth.configured = false;
    render(<AuthPage />);
    enterEmail();
    fireEvent.click(screen.getByRole("button", { name: "Send code to email" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("not available in this preview");
    expect(auth.signInWithOtp).not.toHaveBeenCalled();
  });
});

it("counts down the provider retry time and leaves password and Google login available", async () => {
  auth.signInWithOtp.mockResolvedValue({
    error: new Error("For security purposes, you can only request this after 2 seconds."),
  });
  render(<AuthPage />);
  enterEmail();
  fireEvent.click(screen.getByRole("button", { name: "Send code to email" }));
  await screen.findByRole("timer");
  expect(screen.getByRole("timer")).toHaveTextContent("0:02");
  expect(screen.getByRole("button", { name: "Send code to email" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Continue with Google" })).toBeEnabled();
  fireEvent.click(screen.getByRole("button", { name: /^Password$/ }));
  expect(screen.getByRole("button", { name: /^Log in$/ })).toBeEnabled();
  fireEvent.click(screen.getByRole("button", { name: "Email code" }));
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 2100));
  });
  expect(screen.getByRole("button", { name: "Send code to email" })).toBeEnabled();
  expect(screen.getByRole("alert")).toHaveTextContent("You can try sending an email again");
});
describe("Password login", () => {
  it("uses the password endpoint without sending a code or link", async () => {
    render(<AuthPage />);
    fireEvent.click(screen.getByRole("button", { name: /^Password$/ }));
    fireEvent.change(screen.getByLabelText("Username or email"), {
      target: { value: "learner@gmail.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "test-password" } });
    fireEvent.submit(screen.getByLabelText("Password").closest("form")!);
    await waitFor(() =>
      expect(auth.signInWithPassword).toHaveBeenCalledWith({
        email: "learner@gmail.com",
        password: "test-password",
      }),
    );
    expect(auth.signInWithOtp).not.toHaveBeenCalled();
    expect(screen.queryByLabelText("Verification code")).not.toBeInTheDocument();
  });

  it("creates a username account and starts a session without email", async () => {
    render(<AuthPage />);
    fireEvent.click(screen.getByRole("button", { name: "Create an account" }));
    fireEvent.click(screen.getByRole("button", { name: /^Password$/ }));
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Sam" } });
    fireEvent.change(screen.getByLabelText(/^Country/), { target: { value: "Egypt" } });
    fireEvent.change(screen.getByLabelText("Username"), { target: { value: "sam3" } });
    fireEvent.change(screen.getByLabelText(/^Password/), { target: { value: "test-password" } });
    fireEvent.click(screen.getByRole("button", { name: "Sign up with password" }));

    await waitFor(() =>
      expect(auth.setSession).toHaveBeenCalledWith({
        access_token: "test-access",
        refresh_token: "test-refresh",
      }),
    );
    expect(auth.usernamePassword).toHaveBeenCalledWith({
      data: {
        mode: "signup",
        username: "sam3",
        password: "test-password",
        displayName: "Sam",
        country: "Egypt",
        accountType: "student",
      },
    });
    expect(auth.signInWithOtp).not.toHaveBeenCalled();
    expect(screen.queryByLabelText("Verification code")).not.toBeInTheDocument();
  });

  it("logs in with a username and never requests a verification code", async () => {
    render(<AuthPage />);
    fireEvent.click(screen.getByRole("button", { name: /^Password$/ }));
    fireEvent.change(screen.getByLabelText("Username or email"), { target: { value: "Sam3" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "test-password" } });
    fireEvent.click(screen.getByRole("button", { name: /^Log in$/ }));
    await waitFor(() => expect(auth.setSession).toHaveBeenCalledOnce());
    expect(auth.usernamePassword).toHaveBeenCalledWith({
      data: { mode: "login", username: "Sam3", password: "test-password" },
    });
    expect(auth.signInWithOtp).not.toHaveBeenCalled();
  });
});
