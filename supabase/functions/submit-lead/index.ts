import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

import { sendResendEmail } from "../_shared/notifications/email.ts";
import { escapeHtml } from "../_shared/notifications/html.ts";
import { sendTelegramMessage } from "../_shared/notifications/telegram.ts";

const RATE_LIMIT = 5;
const RATE_WINDOW_SECONDS = 600;

async function hashIp(ip: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(ip),
  );

  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

const ALLOWED_SERVICES = [
  "website",
  "simpleflow-start",
  "marketing",
  "automation",
  "ai",
  "booking",
  "other",
] as const;

const SERVICE_LABELS: Record<(typeof ALLOWED_SERVICES)[number], string> = {
  website: "Website",
  "simpleflow-start": "SimpleFlow Start",
  marketing: "Marketing",
  automation: "Business Automation",
  ai: "AI Solutions",
  booking: "Online Booking",
  other: "Other",
};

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

      // Rate limiting: maximum 5 requests per 10 minutes per IP.
      const ip = req.headers.get("cf-connecting-ip");
      const rateLimitSecret = Deno.env.get("LEAD_RATE_LIMIT_SECRET");

      // Fail closed if the trusted IP header or server secret is missing.
      if (!ip || !rateLimitSecret) {
        console.error("Rate limiting configuration is unavailable");

        return jsonResponse(
          { error: "Service temporarily unavailable" },
          503,
        );
      }

      try {
        const ipHash = await hashIp(ip, rateLimitSecret);

        const { data, error } = await ctx.supabaseAdmin.rpc(
          "consume_lead_rate_limit",
          {
            p_ip_hash: ipHash,
            p_limit: RATE_LIMIT,
            p_window_seconds: RATE_WINDOW_SECONDS,
          },
        );

        if (error) {
          console.error("Rate limit check failed:", error);

          return jsonResponse(
            { error: "Service temporarily unavailable" },
            503,
          );
        }

        const limitResult = Array.isArray(data) ? data[0] : null;

        if (!limitResult || typeof limitResult.allowed !== "boolean") {
          console.error("Invalid rate limit response");

          return jsonResponse(
            { error: "Service temporarily unavailable" },
            503,
          );
        }

        if (!limitResult.allowed) {
          const retryAfter = Number(limitResult.retry_after_seconds) || 600;

          return new Response(
            JSON.stringify({
              error: "Too many requests",
              retryAfterSeconds: retryAfter,
            }),
            {
              status: 429,
              headers: {
                "Content-Type": "application/json",
                "Retry-After": String(retryAfter),
              },
            },
          );
        }
      } catch (err) {
        console.error("Rate limiting failed:", err);

        return jsonResponse(
          { error: "Service temporarily unavailable" },
          503,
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

      const name = typeof payload.name === "string" ? payload.name.trim() : "";

      const email = typeof payload.email === "string"
        ? payload.email.trim().toLowerCase()
        : "";

      const service = typeof payload.service === "string"
        ? payload.service.trim()
        : "";

      const message = typeof payload.message === "string"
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

      const serviceLabel = SERVICE_LABELS[
        service as (typeof ALLOWED_SERVICES)[number]
      ];

      // Send Telegram notification after the lead is saved.
      try {
        const telegramMessage = [
          "<b>New SimpleFlow Lead!</b>",
          "",
          `<b>Name:</b> ${escapeHtml(name)}`,
          `<b>Email:</b> ${escapeHtml(email)}`,
          `<b>Service:</b> ${serviceLabel}`,
          "",
          "<b>Message:</b>",
          escapeHtml(message),
        ].join("\n");

        await sendTelegramMessage({
          text: telegramMessage,
        });

        console.log("Telegram notification sent successfully");
      } catch (err) {
        console.error(
          "Telegram notification failed:",
          err instanceof Error ? err.message : "Unknown error",
        );
      }

      // Send email notification after the lead is saved.
      try {
        const notificationEmail = Deno.env.get("LEAD_NOTIFICATION_EMAIL");

        if (!notificationEmail) {
          throw new Error("Email notification configuration is missing");
        }

        const emailHtml = `
          <h2>New SimpleFlow Lead!</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Service:</strong> ${serviceLabel}</p>
          <h3>Message:</h3>
          <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
        `;

        await sendResendEmail({
          to: notificationEmail,
          subject: "New SimpleFlow Lead",
          html: emailHtml,
          text: [
            "New SimpleFlow Lead!",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            `Service: ${serviceLabel}`,
            "",
            "Message:",
            message,
          ].join("\n"),
        });

        console.log("Email notification sent successfully");
      } catch (err) {
        console.error(
          "Email notification failed:",
          err instanceof Error ? err.message : "Unknown error",
        );
      }

      return jsonResponse({ success: true }, 201);
    },
  ),
};
