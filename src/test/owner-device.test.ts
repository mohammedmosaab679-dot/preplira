import { afterEach, describe, expect, it } from "vitest";
import { isOwnerDevice, markOwnerDevice } from "@/lib/page-views";

describe("owner's own visits", () => {
  afterEach(() => localStorage.clear());
  it("are left out once the stats page has marked this browser", () => {
    expect(isOwnerDevice()).toBe(false);
    markOwnerDevice();
    expect(isOwnerDevice()).toBe(true);
  });
});
