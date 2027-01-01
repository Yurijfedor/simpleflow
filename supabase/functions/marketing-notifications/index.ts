import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

import { sendResendEmail } from "../_shared/notifications/email.ts";
import { escapeHtml } from "../_shared/notifications/html.ts";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const MAX_BODY_SIZE = 2_000;

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
): Response {
  return Response.json(body, { status });
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unknown error";
}

function getRetryDelay(attempt: number): number {
  return Math.min(60 * 2 ** Math.max(0, attempt - 1), 3600);
}

export default {
  fetch: withSupabase(
    { auth: "user" },
    async (req, ctx) => {
      if (req.method !== "POST") {
        return jsonResponse({ error: "Method not allowed" }, 405);
      }

      const contentLength = Number(
        req.headers.get("content-length") ?? 0,
      );

      if (contentLength > MAX_BODY_SIZE) {
        return jsonResponse({ error: "Request too large" }, 413);
      }

      let body: unknown;

      try {
        body = await req.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON" }, 400);
      }

      if (
        typeof body !== "object" ||
        body === null ||
        Array.isArray(body)
      ) {
        return jsonResponse({ error: "Invalid request body" }, 400);
      }

      const eventId = (body as Record<string, unknown>).event_id;

      if (typeof eventId !== "string" || !UUID_REGEX.test(eventId)) {
        return jsonResponse({ error: "Invalid event_id" }, 400);
      }

      const sender = Deno.env.get("MARKETING_NOTIFICATION_FROM");

      if (!sender) {
        console.error(
          "Marketing notification sender is not configured",
        );

        return jsonResponse(
          { error: "Notification delivery is not configured" },
          503,
        );
      }

      // Claim using the authenticated user's JWT.
      const { data: claimRows, error: claimError } = await ctx.supabase
        .rpc(
          "claim_marketing_notification_event",
          { p_event_id: eventId },
        );

      if (claimError) {
        console.error("Notification claim failed:", claimError.message);

        return jsonResponse(
          { error: "Could not claim notification" },
          403,
        );
      }

      const claim = Array.isArray(claimRows) ? claimRows[0] : null;

      if (!claim) {
        return jsonResponse({
          success: true,
          processed: false,
          reason: "Event is not available for processing",
        });
      }

      const claimToken = claim.claim_token as string;

      const admin = ctx.supabaseAdmin;
      let eventAttempts = 1;

      try {
        const { data: event, error: eventError } = await admin
          .from("marketing_notification_events")
          .select("attempts")
          .eq("id", eventId)
          .eq("claim_token", claimToken)
          .single();

        if (eventError || !event) {
          throw eventError ?? new Error("Claimed notification event not found");
        }

        eventAttempts = Number(event.attempts);

        // Resolve recipients exclusively on the server.
        const { data: recipients, error: recipientsError } = await admin
          .rpc(
            "get_marketing_notification_recipients",
            { p_event_id: eventId },
          );

        if (recipientsError) {
          throw recipientsError;
        }

        // Load the content title for the notification.
        const { data: content, error: contentError } = await admin
          .from("marketing_content")
          .select("title")
          .eq("id", claim.content_id)
          .single();

        if (contentError || !content) {
          throw contentError ??
            new Error("Marketing content not found");
        }

        const validRecipients = (recipients ?? []).filter(
          (
            recipient: {
              recipient_user_id?: string;
              recipient_email?: string;
            },
          ) =>
            typeof recipient.recipient_user_id === "string" &&
            typeof recipient.recipient_email === "string" &&
            recipient.recipient_email.length > 0,
        );

        // No eligible recipients is a valid completed event.
        if (validRecipients.length === 0) {
          const { data: completedEvent, error: completeError } = await admin
            .from("marketing_notification_events")
            .update({
              status: "processed",
              processed_at: new Date().toISOString(),
              locked_at: null,
              claim_token: null,
              last_error: null,
              updated_at: new Date().toISOString(),
            })
            .eq("id", eventId)
            .eq("claim_token", claimToken)
            .select("id")
            .maybeSingle();

          if (completeError) throw completeError;

          if (!completedEvent) {
            return jsonResponse({
              success: false,
              processed: false,
              reason: "Event lease was lost",
            }, 409);
          }

          return jsonResponse({
            success: true,
            processed: true,
            recipientCount: 0,
          });
        }

        // Create delivery records idempotently.
        const deliveryRows = validRecipients.map(
          (recipient: {
            recipient_user_id: string;
            recipient_email: string;
          }) => ({
            event_id: eventId,
            recipient_user_id: recipient.recipient_user_id,
            recipient_email: recipient.recipient_email,
            status: "pending",
          }),
        );

        const { error: upsertError } = await admin
          .from("marketing_notification_deliveries")
          .upsert(deliveryRows, {
            onConflict: "event_id,recipient_user_id",
            ignoreDuplicates: true,
          });

        if (upsertError) throw upsertError;

        const { data: deliveries, error: deliveriesError } = await admin
          .from("marketing_notification_deliveries")
          .select(
            "id, recipient_user_id, recipient_email, status, attempts",
          )
          .eq("event_id", eventId);

        if (deliveriesError) throw deliveriesError;

        const decisionLabel = claim.decision === "approved"
          ? "freigegeben"
          : "Änderungen gewünscht";

        const actorLabel = claim.actor_type === "client"
          ? "Kunde"
          : "Administrator";

        let failedCount = 0;

        for (const delivery of deliveries ?? []) {
          if (
            delivery.status === "sent" ||
            delivery.status === "exhausted"
          ) {
            continue;
          }

          // Atomically claim this recipient's delivery.
          const { data: deliveryClaimRows, error: deliveryClaimError } =
            await admin.rpc("claim_marketing_notification_delivery", {
              p_delivery_id: delivery.id,
              p_event_claim_token: claimToken,
            });

          if (deliveryClaimError) {
            failedCount++;
            console.error(
              "Could not claim delivery:",
              deliveryClaimError.message,
            );
            continue;
          }

          const deliveryClaim = Array.isArray(deliveryClaimRows)
            ? deliveryClaimRows[0]
            : null;

          if (!deliveryClaim) {
            const { data: currentDelivery, error: currentDeliveryError } =
              await admin
                .from("marketing_notification_deliveries")
                .select("status")
                .eq("id", delivery.id)
                .maybeSingle();

            if (currentDeliveryError) {
              throw currentDeliveryError;
            }

            if (
              currentDelivery?.status === "sent" ||
              currentDelivery?.status === "exhausted"
            ) {
              continue;
            }

            failedCount++;

            console.warn(
              "Delivery was not claimed:",
              delivery.id,
              currentDelivery?.status ?? "missing",
            );

            continue;
          }
          const deliveryClaimToken = deliveryClaim
            .delivery_claim_token as string;

          try {
            const comment = typeof claim.comment === "string"
              ? claim.comment
              : "";

            const safeTitle = escapeHtml(content.title);
            const safeComment = escapeHtml(comment).replace(
              /\n/g,
              "<br>",
            );

            const subject = `SimpleFlow Marketing: ${decisionLabel}`;

            const html = `
            <h2>Marketing-Update</h2>
            <p>Ein Beitrag wurde von <strong>${actorLabel}</strong>
            <strong>${decisionLabel}</strong>.</p>
            <p><strong>Beitrag:</strong> ${safeTitle}</p>
            ${comment ? `<h3>Kommentar</h3><p>${safeComment}</p>` : ""}
            `;

            const text = [
              "Marketing-Update",
              "",
              `Aktion: ${decisionLabel}`,
              `Akteur: ${actorLabel}`,
              `Beitrag: ${content.title}`,
              comment ? "" : null,
              comment ? `Kommentar: ${comment}` : null,
            ].filter((line) => line !== null).join("\n");

            await sendResendEmail({
              to: delivery.recipient_email,
              from: sender,
              subject,
              html,
              text,
              idempotencyKey:
                `marketing-approval/${eventId}/${delivery.recipient_user_id}`,
            });

            // Only the current delivery lease owner can mark it as sent.
            const { data: sentRow, error: sentError } = await admin
              .from("marketing_notification_deliveries")
              .update({
                status: "sent",
                sent_at: new Date().toISOString(),
                last_error: null,
                locked_at: null,
                claim_token: null,
                updated_at: new Date().toISOString(),
              })
              .eq("id", delivery.id)
              .eq("event_id", eventId)
              .eq("claim_token", deliveryClaimToken)
              .select("id")
              .maybeSingle();

            if (sentError) throw sentError;

            if (!sentRow) {
              failedCount++;

              console.warn(
                "Delivery lease was lost before marking sent:",
                delivery.id,
              );

              continue;
            }
          } catch (error) {
            const message = getErrorMessage(error).slice(0, 1000);

            // A stale process must not overwrite a newer claim's state.
            const { error: failureUpdateError } = await admin
              .from("marketing_notification_deliveries")
              .update({
                status: "failed",
                last_error: message,
                locked_at: null,
                claim_token: null,
                updated_at: new Date().toISOString(),
              })
              .eq("id", delivery.id)
              .eq("event_id", eventId)
              .eq("claim_token", deliveryClaimToken);

            if (failureUpdateError) {
              console.error(
                "Could not record delivery failure:",
                failureUpdateError.message,
              );
            }

            failedCount++;

            console.error(
              "Marketing email delivery failed:",
              message,
            );
          }
        }

        const { data: finalDeliveries, error: finalError } = await admin
          .from("marketing_notification_deliveries")
          .select("status")
          .eq("event_id", eventId);

        if (finalError) throw finalError;

        const hasFailures = (finalDeliveries ?? []).some(
          (delivery) =>
            delivery.status !== "sent" &&
            delivery.status !== "exhausted",
        );

        if (hasFailures) {
          const retryDelay = getRetryDelay(eventAttempts);

          const { data: updatedEvent, error: updateError } = await admin
            .from("marketing_notification_events")
            .update({
              status: "failed",
              next_attempt_at: new Date(
                Date.now() + retryDelay * 1000,
              ).toISOString(),
              locked_at: null,
              claim_token: null,
              last_error: `${failedCount} delivery(s) failed`,
              updated_at: new Date().toISOString(),
            })
            .eq("id", eventId)
            .eq("claim_token", claimToken)
            .select("id")
            .maybeSingle();

          if (updateError) throw updateError;

          if (!updatedEvent) {
            return jsonResponse({
              success: false,
              processed: false,
              reason: "Event lease was lost",
            }, 409);
          }

          return jsonResponse({
            success: false,
            processed: false,
            failedCount,
          }, 502);
        }

        const { data: completedEvent, error: completeError } = await admin
          .from("marketing_notification_events")
          .update({
            status: "processed",
            processed_at: new Date().toISOString(),
            locked_at: null,
            claim_token: null,
            last_error: null,
            updated_at: new Date().toISOString(),
          })
          .eq("id", eventId)
          .eq("claim_token", claimToken)
          .select("id")
          .maybeSingle();

        if (completeError) throw completeError;

        if (!completedEvent) {
          return jsonResponse({
            success: false,
            processed: false,
            reason: "Event lease was lost",
          }, 409);
        }
        return jsonResponse({
          success: true,
          processed: true,
          recipientCount: (finalDeliveries ?? []).length,
        });
      } catch (error) {
        const message = getErrorMessage(error).slice(0, 1000);

        console.error(
          "Marketing notification processing failed:",
          message,
        );

        const retryDelay = getRetryDelay(eventAttempts);

        const { data: failedEvent, error: failureError } = await admin
          .from("marketing_notification_events")
          .update({
            status: "failed",
            next_attempt_at: new Date(
              Date.now() + retryDelay * 1000,
            ).toISOString(),
            locked_at: null,
            claim_token: null,
            last_error: message,
            updated_at: new Date().toISOString(),
          })
          .eq("id", eventId)
          .eq("claim_token", claimToken)
          .select("id")
          .maybeSingle();

        if (failureError) {
          console.error("Could not release event lease:", failureError.message);
        }

        return jsonResponse({
          error: "Notification processing failed",
          leaseLost: !failedEvent,
        }, 502);
      }
    },
  ),
};
