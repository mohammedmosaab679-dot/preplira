import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EntryTour } from "@/components/EntryTour";
import { SECTION_TOURS } from "@/components/section-tours";
import { REPLAY_EVENT } from "@/lib/welcome-tour";

const place = vi.hoisted(() => ({ pathname: "/act" }));
vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  useRouterState: ({ select }: { select: (s: { location: typeof place }) => unknown }) =>
    select({ location: place }),
}));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user: null, loading: false }) }));

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("ACT and AP tours", () => {
  for (const id of ["act", "ap"] as const) {
    const tour = SECTION_TOURS[id];
    it(`${id}: shows once, reaches the end and can be replayed`, async () => {
      place.pathname = `/${id}`;
      const view = render(<EntryTour />);
      expect(await screen.findByRole("dialog", { name: tour.name })).toBeVisible();
      for (let i = 1; i < tour.scenes.length; i++)
        fireEvent.click(screen.getByRole("button", { name: "Next" }));
      await act(() => new Promise((resolve) => setTimeout(resolve, 1000)));
      fireEvent.click(screen.getByRole("button", { name: tour.done }));
      expect(screen.queryByRole("dialog")).toBeNull();
      // Finishing a section tour leaves the SAT welcome tour for the SAT pages.
      expect(localStorage.getItem("preplira:welcome-seen")).toBeNull();
      view.unmount();
      render(<EntryTour />);
      expect(screen.queryByRole("dialog")).toBeNull();
      act(() => void window.dispatchEvent(new Event(REPLAY_EVENT)));
      expect(screen.getByRole("dialog", { name: tour.name })).toBeVisible();
      fireEvent.click(screen.getByRole("button", { name: "Skip tour" }));
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  }
});
