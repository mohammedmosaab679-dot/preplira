// Server-only: calls OpenAI directly. Never import this module into browser code.
export class GatewayError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function generateText(
  instructions: string,
  input: string,
  attachments: Array<{ name: string; mimeType: string; dataBase64: string }> = [],
  options: { maxOutputTokens?: number; timeoutMs?: number } = {},
): Promise<string> {
  const key = process.env["OPENAI_API_KEY"]?.trim();
  if (!key) throw new GatewayError(401, "AI is not configured.");
  let res: Response;
  try {
    res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: process.env["OPENAI_MODEL"]?.trim() || "gpt-6-astra",
        instructions,
        input: attachments.length
          ? [
              {
                role: "user",
                content: [
                  { type: "input_text", text: input },
                  ...attachments.map((file) =>
                    file.mimeType.startsWith("image/")
                      ? {
                          type: "input_image",
                          image_url: `data:${file.mimeType};base64,${file.dataBase64}`,
                        }
                      : {
                          type: "input_file",
                          filename: file.name,
                          file_data: `data:${file.mimeType || "application/octet-stream"};base64,${file.dataBase64}`,
                        },
                  ),
                ],
              },
            ]
          : input,
        reasoning: { effort: "low" },
        store: false,
        max_output_tokens: options.maxOutputTokens ?? 6000,
        stream: false,
      }),
      signal: AbortSignal.timeout(options.timeoutMs ?? 90000),
    });
  } catch {
    throw new GatewayError(503, "The AI coach could not connect. Please try again.");
  }
  if (!res.ok) {
    const failure = (await res.json().catch(() => null)) as { error?: { code?: string } } | null;
    // Log only status; provider responses can contain sensitive request content.
    console.error("OpenAI request failed", res.status);
    const msg =
      failure?.error?.code === "insufficient_quota"
        ? "The AI service has no available credits. Please contact the site owner."
        : res.status === 429
          ? "Too many requests right now — try again in a minute."
          : res.status === 402
            ? "The AI service has no available credits. Please contact the site owner."
            : res.status === 403
              ? "AI access is unavailable. Please contact the site owner."
              : res.status === 401
                ? "The AI service connection needs attention. Please contact the site owner."
                : "The AI coach is unavailable right now.";
    throw new GatewayError(res.status, msg);
  }
  const result = (await res.json().catch(() => null)) as {
    status?: string;
    output?: Array<{ type: string; content?: Array<{ type: string; text?: string }> }>;
  } | null;
  if (result?.status !== "completed") {
    throw new GatewayError(502, "The AI coach could not complete its answer. Please try again.");
  }
  const out = (result.output ?? [])
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content ?? [])
    .filter((part) => part.type === "output_text" && typeof part.text === "string")
    .map((part) => part.text)
    .join("");
  if (!out.trim()) throw new GatewayError(500, "The AI returned an empty response.");
  return out;
}

export function extractJson<T>(text: string): T {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end < start)
    throw new GatewayError(500, "The AI returned an unreadable answer. Try again.");
  return JSON.parse(text.slice(start, end + 1)) as T;
}
