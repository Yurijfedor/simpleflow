import { supabase } from "../lib/supabase";

/**
 * Starts asynchronous marketing notification delivery.
 *
 * Notification failures must never undo a saved approval.
 * Failed delivery remains recoverable through the notification outbox.
 */
export async function dispatchMarketingNotification(
    eventId: string,
): Promise<void> {
    if (!eventId) return;

    try {
        const { error } = await supabase.functions.invoke(
            "marketing-notifications",
            {
                body: {
                    event_id: eventId,
                },
            },
        );

        if (error) {
            console.warn(
                "Marketing notification dispatch failed:",
                error.message,
            );
        }
    } catch (error) {
        console.warn(
            "Marketing notification dispatch failed:",
            error,
        );
    }
}
