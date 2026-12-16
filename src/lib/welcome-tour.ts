/** Whether this device has been through the welcome tour. */
const KEY = "preplira:welcome-seen";
export const TOUR_EVENT = "preplira:welcome-done";

export function welcomeSeen() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return true; // Nothing can be remembered, so do not replay on every page.
  }
}

export function markWelcomeSeen() {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    /* It simply shows again next visit. */
  }
  window.dispatchEvent(new Event(TOUR_EVENT));
}
