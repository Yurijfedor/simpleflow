export type ApprovalStatus =
    | "pending"
    | "approved"
    | "changes_requested";

export type SocialPlatform = "facebook" | "instagram";

export interface ApprovalPost {
    id: string;
    date: string;
    title: string;
    text: string;
    image: string;
    platforms: SocialPlatform[];
    status: ApprovalStatus;
    feedback?: string;
}
