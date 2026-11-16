import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { AccountMenu } from "@/components/AccountMenu";
const { signOut, navigate } = vi.hoisted(() => ({
  signOut: vi.fn().mockResolvedValue({ error: null }),
  navigate: vi.fn(),
}));
vi.mock("@/hooks/use-auth", () => ({
  useAuth: () => ({ user: { email: "student@example.test", user_metadata: {} }, loading: false }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { signOut } } }));
vi.mock("@/hooks/use-account-role",()=>({useAccountRole:()=>({role:"student",roleLoading:false,roleError:""})}));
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
  it("keeps sign-out accessible in the account menu after simplifying navigation", async () => {
    render(<AccountMenu returnTo="/dashboard" />);
    fireEvent.keyDown(screen.getByRole("button", { name: "My account" }), { key: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    await waitFor(() => expect(signOut).toHaveBeenCalledOnce());
    await waitFor(() => expect(navigate).toHaveBeenCalledWith({ to: "/" }));
  });
});
