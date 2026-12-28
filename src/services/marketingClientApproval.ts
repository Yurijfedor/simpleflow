import { supabase } from "../lib/supabase";

export type ClientApprovalDecision =
    | "approved"
    | "changes_requested";

export interface SubmitClientApprovalParams {
    contentId: string;
    decision: ClientApprovalDecision;
    comment?: string;
}

export async function submitClientApproval({
    contentId,
    decision,
    comment,
}: SubmitClientApprovalParams): Promise<void> {
    const normalizedComment = comment?.trim() || null;

    if (!contentId) {
        throw new Error("Marketing content ID is required.");
    }

    if (
        decision !== "approved" &&
        decision !== "changes_requested"
    ) {
        throw new Error("Invalid approval decision.");
    }

    if (normalizedComment && normalizedComment.length > 5000) {
        throw new Error("Comment cannot exceed 5000 characters.");
    }

    const { error } = await supabase.rpc(
        "submit_client_approval",
        {
            p_content_id: contentId,
            p_decision: decision,
            p_comment: normalizedComment,
        },
    );

    if (error) {
        throw new Error(error.message);
    }
}
