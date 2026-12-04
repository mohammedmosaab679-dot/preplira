/** Invite a friend: the inviter's id travels in the link and waits on this device until it pays. */
export const REFERRAL_STORAGE_KEY = "preplira:invited-by";
export const REFERRER_CREDITS = 200;
export const INVITEE_CREDITS = 100;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isReferralId = (value: unknown): value is string =>
  typeof value === "string" && UUID.test(value);

export const inviteLink = (userId: string, origin = "https://preplira.fyi") =>
  `${origin}/home?ref=${userId}`;

/** Keeps the first inviter seen on this device; a later link does not replace it. */
export function rememberReferral(search: string) {
  try {
    const ref = new URLSearchParams(search).get("ref");
    if (isReferralId(ref) && !localStorage.getItem(REFERRAL_STORAGE_KEY))
      localStorage.setItem(REFERRAL_STORAGE_KEY, ref);
  } catch {
    // Invites are a bonus; private browsing without storage simply skips them.
  }
}

export function pendingReferral() {
  try {
    const ref = localStorage.getItem(REFERRAL_STORAGE_KEY);
    return isReferralId(ref) ? ref : null;
  } catch {
    return null;
  }
}

export function forgetReferral() {
  try {
    localStorage.removeItem(REFERRAL_STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}

export type ReferralResult =
  | "rewarded"
  | "already"
  | "self"
  | "not-students"
  | "not-new"
  | "no-test-yet"
  | "referrer-limit"
  | "unavailable";

/** Whether the device should keep the invite for a later try. */
export const keepReferral = (result: ReferralResult) =>
  result === "no-test-yet" || result === "unavailable";
