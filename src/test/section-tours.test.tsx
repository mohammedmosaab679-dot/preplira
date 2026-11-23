import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { FirstVisitTours } from "@/components/FirstVisitTours";

const state = vi.hoisted(() => ({
  auth: {
    loading: false,
    user: null as { id: string; user_metadata: Record<string, unknown> } | null,
  },
  location: { pathname: "/math", search: {} as Record<string, string> },
  update: vi.fn().mockResolvedValue({ error: null }),
}));

vi.mock("@tanstack/react-router", () => ({
  useRouterState: ({
    select,
  }: {
    select: (snapshot: { location: typeof state.location }) => unknown;
  }) => select({ location: state.location }),
}));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => state.auth }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { updateUser: state.update } },
}));

beforeEach(() => {
  state.auth.user = {
    id: "new-student",
    user_metadata: { preplira_welcome_done: true, preplira_section_tours: true },
  };
  state.location = { pathname: "/math", search: {} };
  state.update.mockClear();
  localStorage.clear();
});
afterEach(cleanup);

it("remembers each section tour separately and can skip all remaining tours", async () => {
  const first = render(<FirstVisitTours />);
  expect(await screen.findByRole("dialog", { name: "Prep tour" })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Skip tour" }));
  expect(state.update).toHaveBeenCalledWith({ data: { preplira_prep_tour_done: true } });
  first.unmount();

  const later = render(<FirstVisitTours />);
  expect(screen.queryByRole("dialog")).toBeNull();
  state.location = { pathname: "/tournaments", search: {} };
  later.rerender(<FirstVisitTours />);
  expect(await screen.findByRole("dialog", { name: "Competitive tour" })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Unlock a Pro discount" }));
  expect(screen.getByRole("heading", { name: "Unlock a Pro discount" })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Skip all tours" }));
  expect(state.update).toHaveBeenLastCalledWith({ data: { preplira_section_tours: false } });
  later.unmount();
  render(<FirstVisitTours />);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("keeps tours out of live rooms and away from established or signed-out accounts", () => {
  state.location = { pathname: "/competitive", search: { room: "existing-room" } };
  const screenState = render(<FirstVisitTours />);
  expect(screen.queryByRole("dialog")).toBeNull();
  state.location = { pathname: "/english", search: {} };
  state.auth.user = { id: "returning", user_metadata: { preplira_welcome_done: true } };
  screenState.rerender(<FirstVisitTours />);
  expect(screen.queryByRole("dialog")).toBeNull();
  state.auth.user = null;
  screenState.rerender(<FirstVisitTours />);
  expect(screen.queryByRole("dialog")).toBeNull();
});
