import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ComplimentaryTrialNotice } from "@/components/ComplimentaryTrialNotice";

const state = vi.hoisted(() => ({ allowed: true, userId: "friend", getUser: vi.fn() }));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user: { id: state.userId } }) }));
vi.mock("@/hooks/use-pro-access", () => ({ useProAccess: () => ({ allowed: state.allowed }) }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { getUser: state.getUser } },
}));

beforeEach(() => {
  localStorage.clear();
  state.allowed = true;
  state.userId = "friend";
  const started = new Date().toISOString();
  state.getUser.mockResolvedValue({
    data: {
      user: {
        id: "friend",
        app_metadata: {
          preplira_complimentary_trial: {
            started_at: started,
            expires_at: new Date(Date.parse(started) + 7 * 86400000).toISOString(),
          },
        },
      },
    },
    error: null,
  });
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

it("explains the free grant and remembers dismissal for the account and expiry", async () => {
  const first = render(<ComplimentaryTrialNotice />);
  expect(await screen.findByRole("dialog")).toHaveTextContent("7 days of free VIP access");
  expect(screen.getByRole("dialog")).toHaveTextContent("You won’t be charged");
  fireEvent.click(screen.getByRole("button", { name: "Start exploring Pro" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  first.unmount();
  render(<ComplimentaryTrialNotice />);
  await waitFor(() => expect(state.getUser).toHaveBeenCalledTimes(2));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

it("does not show a trial for an account without Pro access", () => {
  state.allowed = false;
  render(<ComplimentaryTrialNotice />);
  expect(state.getUser).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

it("ignores expired grants", async () => {
  state.getUser.mockResolvedValue({
    data: {
      user: {
        id: "friend",
        app_metadata: {
          preplira_complimentary_trial: {
            started_at: "2026-01-01T00:00:00.000Z",
            expires_at: "2026-01-08T00:00:00.000Z",
          },
        },
      },
    },
    error: null,
  });
  render(<ComplimentaryTrialNotice />);
  await waitFor(() => expect(state.getUser).toHaveBeenCalledOnce());
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
