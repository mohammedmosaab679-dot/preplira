export const VAPID_PUBLIC_KEY: string;
export function isPushEndpoint(value: string): boolean;
export function vapidHeader(endpoint: string, jwk: JsonWebKey, now?: number): Promise<string>;
export function sendStreakReminders(
  env: Record<string, string | undefined>,
  request?: typeof fetch,
): Promise<{ sent: number; removed: number }>;
