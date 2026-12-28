export type MarketingContentStatus =
    | "draft"
    | "pending_approval"
    | "approved"
    | "changes_requested"
    | "scheduled"
    | "published"
    | "failed";

export interface MarketingContent {
    id: string;
    client_id: string;
    title: string;
    content_text: string;
    image_url: string | null;
    scheduled_at: string | null;
    status: MarketingContentStatus;
    platforms: string[];
    created_at: string;
    updated_at: string;
}

import { supabase } from "../lib/supabase";

const GRUENWERK_CLIENT_ID = "363b7868-52df-4ed8-947b-f791c9b8846f";

export async function getMarketingContent(): Promise<MarketingContent[]> {
    const { data, error } = await supabase
        .from("marketing_content")
        .select("*")
        .eq("client_id", GRUENWERK_CLIENT_ID)
        .order("scheduled_at", { ascending: true });

    if (error) {
        throw new Error(`Failed to load marketing content: ${error.message}`);
    }

    return (data ?? []) as MarketingContent[];
}

export async function recordMarketingApproval(
    contentId: string,
    decision: "approved" | "changes_requested",
    comment?: string,
): Promise<void> {
    const { error } = await supabase.rpc("record_marketing_approval", {
        p_content_id: contentId,
        p_decision: decision,
        p_comment: comment?.trim() || null,
    });

    if (error) {
        throw new Error(`Failed to save approval: ${error.message}`);
    }
}

export interface MarketingApproval {
    content_id: string;
    user_id: string;
    actor_type: "admin" | "client";
    decision: "approved" | "changes_requested";
    comment: string | null;
    created_at: string;
}

export async function getMarketingApprovals(
    contentIds: string[],
): Promise<MarketingApproval[]> {
    if (contentIds.length === 0) return [];

    const { data, error } = await supabase
        .from("marketing_approvals")
        .select(
            "content_id, user_id, actor_type, decision, comment, created_at",
        )
        .in("content_id", contentIds)
        .order("created_at", { ascending: false });

    if (error) {
        throw new Error(`Failed to load approval history: ${error.message}`);
    }

    return (data ?? []) as MarketingApproval[];
}
