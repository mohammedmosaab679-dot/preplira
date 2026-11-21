import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { AccountMenu } from "@/components/AccountMenu";
const { signOut, navigate, rpc, authState, roleState } = vi.hoisted(() => ({
  signOut: vi.fn().mockResolvedValue({ error: null }),
  navigate: vi.fn(),
  rpc: vi.fn().mockResolvedValue({ data: { balance: 5015 }, error: null }),
  authState: { user: { id: "student-a", email: "student@example.test", user_metadata: {} } },
  roleState: { role: "student", roleLoading: false, roleError: "" },
}));
vi.mock("@/hooks/use-auth", () => ({
  useAuth: () => ({ user: authState.user, loading: false }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { signOut }, rpc } }));
vi.mock("@/hooks/use-account-role", () => ({ useAccountRole: () => roleState }));
vi.mock("@/components/LoginStreak", () => ({ LoginStreak: () => null }));
const renderMenu = () =>
  render(<AccountMenu returnTo="/dashboard" />, {
    wrapper: ({ children }) => (
      <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>
    ),
  });
vi.mock("@tanstack/react-router", () => ({
  useNavigate: () => navigate,
  Link: ({ to, children, ...props }: { to: string; children: ReactNode }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
describe("Account actions", () => {
  it("shows the signed-in student's spendable balance and links to the store", async () => {
    renderMenu();
    expect(
      await screen.findByRole("link", { name: "5,015 credits available. Open Credit Store" }),
    ).toHaveAttribute("href", "/credit-store");
    expect(rpc).toHaveBeenCalledWith("credit_store_status");
  });
  it("keeps the student wallet out of teacher accounts", () => {
    roleState.role = "teacher";
    try {
      renderMenu();
      expect(screen.queryByRole("link", { name: /credits available/ })).toBeNull();
      expect(rpc).not.toHaveBeenCalled();
    } finally {
      roleState.role = "student";
    }
  });
  it("keeps sign-out accessible in the account menu after simplifying navigation", async () => {
    renderMenu();
    fireEvent.keyDown(screen.getByRole("button", { name: "My account" }), { key: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    await waitFor(() => expect(signOut).toHaveBeenCalledOnce());
    await waitFor(() => expect(navigate).toHaveBeenCalledWith({ to: "/" }));
  });
});
