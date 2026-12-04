/** A same-site path to return to after signing in, or undefined for anything else. */
export function safeReturnTo(value: unknown): string | undefined {
  return typeof value === "string" && /^\/(?!\/)[A-Za-z0-9/_?&=.%#-]*$/.test(value)
    ? value
    : undefined;
}
