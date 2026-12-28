import { supabase } from "../lib/supabase";

export type MarketingPortalContentStatus =
    | "draft"
    | "pending_approval"
    | "approved"
    | "changes_requested"
    | "scheduled"
    | "published"
    | "failed";

export interface MarketingPortalPost {
    id: string;
    client_id: string;
    title: string;
    content_text: string;
    image_url: string | null;
    scheduled_at: string | null;
    status: MarketingPortalContentStatus;
    platforms: string[];
    created_at: string;
    updated_at: string;
}

export interface MarketingPortalApproval {
    content_id: string;
    user_id: string;
    actor_type: "admin" | "client";
    decision: "approved" | "changes_requested";
    comment: string | null;
    created_at: string;
}

export interface MarketingPortalData {
    posts: MarketingPortalPost[];
    approvalsByContentId: Record<string, MarketingPortalApproval[]>;
}

export async function getMarketingPortalData(
    clientIds: string[],
): Promise<MarketingPortalData> {
    if (clientIds.length === 0) {
        return {
            posts: [],
            approvalsByContentId: {},
        };
    }

    const { data: contentData, error: contentError } = await supabase
        .from("marketing_content")
        .select(
            "id, client_id, title, content_text, image_url, scheduled_at, status, platforms, created_at, updated_at",
        )
        .in("client_id", clientIds)
        .order("scheduled_at", {
            ascending: true,
            nullsFirst: false,
        });

    if (contentError) {
        throw new Error(
            `Failed to load marketing content: ${contentError.message}`,
        );
    }

    const posts = (contentData ?? []) as MarketingPortalPost[];

    if (posts.length === 0) {
        return {
            posts: [],
            approvalsByContentId: {},
        };
    }

    const contentIds = posts.map((post) => post.id);

    const { data: approvalData, error: approvalError } = await supabase
        .from("marketing_approvals")
        .select(
            "content_id, user_id, actor_type, decision, comment, created_at",
        )
        .in("content_id", contentIds)
        .order("created_at", {
            ascending: false,
        });

    if (approvalError) {
        throw new Error(
            `Failed to load approval history: ${approvalError.message}`,
        );
    }

    const approvals = (approvalData ?? []) as MarketingPortalApproval[];

    const approvalsByContentId: Record<
        string,
        MarketingPortalApproval[]
    > = {};

    for (const approval of approvals) {
        if (!approvalsByContentId[approval.content_id]) {
            approvalsByContentId[approval.content_id] = [];
        }

        approvalsByContentId[approval.content_id].push(approval);
    }

    return {
        posts,
        approvalsByContentId,
    };
}
