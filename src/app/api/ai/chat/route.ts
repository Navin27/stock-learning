import { jsonError, jsonOk } from "@/lib/api-response";
import { getSession } from "@/lib/auth";

/**
 * Bonus: AI tutor hook. Wire to OpenAI / Bedrock here; returns a stub so the route is deployable.
 */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);

  const body = await req.json().catch(() => ({}));
  const message = typeof body.message === "string" ? body.message : "";

  return jsonOk({
    reply:
      message.trim().length === 0
        ? "Ask a specific question about a lesson concept (e.g., limit vs market orders)."
        : `Stub tutor response — connect an LLM provider to personalize this. You asked: "${message.slice(0, 200)}"`,
    model: "stub",
  });
}
