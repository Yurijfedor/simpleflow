
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const ALLOWED_SERVICES = [
  "website",
  "automation",
  "ai",
  "booking",
  "other",
] as const;

const MAX_BODY_SIZE = 10_000;

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
): Response {
  return Response.json(body, { status });
}

export default {
  fetch: withSupabase(
    { auth: "publishable" },
    async (req, ctx) => {
      if (req.method !== "POST") {
        return jsonResponse(
          { error: "Method not allowed" },
          405,
        );
      }

      const contentLength = Number(
        req.headers.get("content-length") ?? 0,
      );

      if (contentLength > MAX_BODY_SIZE) {
        return jsonResponse(
          { error: "Request too large" },
          413,
        );
      }

      let body: unknown;

      try {
        body = await req.json();
      } catch {
        return jsonResponse(
          { error: "Invalid JSON" },
          400,
        );
      }

      if (
        typeof body !== "object" ||
        body === null ||
        Array.isArray(body)
      ) {
        return jsonResponse(
          { error: "Invalid request body" },
          400,
        );
      }

      const payload = body as Record<string, unknown>;

      // Honeypot: bots may fill this hidden field.
      if (
        typeof payload.website_url === "string" &&
        payload.website_url.trim() !== ""
      ) {
        // Return success without storing the submission.
        return jsonResponse({ success: true });
      }

      const name =
        typeof payload.name === "string"
          ? payload.name.trim()
          : "";

      const email =
        typeof payload.email === "string"
          ? payload.email.trim().toLowerCase()
          : "";

      const service =
        typeof payload.service === "string"
          ? payload.service.trim()
          : "";

      const message =
        typeof payload.message === "string"
          ? payload.message.trim()
          : "";

      if (name.length < 2 || name.length > 120) {
        return jsonResponse(
          { error: "Name must contain 2–120 characters" },
          400,
        );
      }

      if (
        email.length < 3 ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        return jsonResponse(
          { error: "Invalid email address" },
          400,
        );
      }

      if (
        !ALLOWED_SERVICES.includes(
          service as (typeof ALLOWED_SERVICES)[number],
        )
      ) {
        return jsonResponse(
          { error: "Invalid service" },
          400,
        );
      }

      if (message.length < 10 || message.length > 5000) {
        return jsonResponse(
          { error: "Message must contain 10–5000 characters" },
          400,
        );
      }

      const { error } = await ctx.supabaseAdmin
        .from("leads")
        .insert({
          name,
          email,
          service,
          message,
        });

      if (error) {
        console.error("Lead insert failed:", error);

        return jsonResponse(
          { error: "Could not submit your request" },
          500,
        );
      }

      return jsonResponse({ success: true }, 201);
    },
  ),
};
