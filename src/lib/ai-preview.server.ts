export function isAiPreviewFree(): boolean {
  return process.env["AI_PREVIEW_FREE"] === "true";
}
