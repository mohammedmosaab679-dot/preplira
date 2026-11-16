import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { AuthPage } from "@/routes/auth";

const auth = vi.hoisted(() => ({
  configured: true,
  signInWithOtp: vi.fn(),
  verifyOtp: vi.fn(),
  signInWithOAuth: vi.fn(),
}));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user: null, loading: false }) }));
vi.mock("@/integrations/supabase/client", () => ({
  isSupabaseConfigured: () => auth.configured,
  supabase: { auth },
}));
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => () => ({ useSearch: () => ({}) }),
  Link: ({ to, children, ...props }: { to: string; children: ReactNode }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

beforeEach(() => {
  auth.configured = true;
  auth.signInWithOtp.mockResolvedValue({ error: null });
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
            redirectTo: `${window.location.origin}/auth?returnTo=${encodeURIComponent(role === "Teacher" ? "/teacher" : "/dashboard")}`,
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
      options: { shouldCreateUser: false },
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
