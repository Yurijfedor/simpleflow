import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "./useAuth";

export type MarketingClientMembership = {
    id: string;
    client_id: string;
    user_id: string;
    role: "owner" | "manager" | "client";
    created_at: string;
};

type MarketingClientState = {
    userId: string | null;
    memberships: MarketingClientMembership[];
    loading: boolean;
    error: string | null;
};

export function useMarketingClient() {
    const { user, loading: authLoading } = useAuth();

    const [state, setState] = useState<MarketingClientState>({
        userId: null,
        memberships: [],
        loading: true,
        error: null,
    });

    useEffect(() => {
        if (authLoading || !user) return;

        const currentUser = user;
        let active = true;

        async function loadMemberships() {
            const { data, error } = await supabase
                .from("marketing_client_users")
                .select("id, client_id, user_id, role, created_at")
                .eq("user_id", currentUser.id);

            if (!active) return;

            setState({
                userId: currentUser.id,
                memberships: (data ?? []) as MarketingClientMembership[],
                loading: false,
                error: error?.message ?? null,
            });
        }

        void loadMemberships();

        return () => {
            active = false;
        };
    }, [authLoading, user]);

    const isCurrentUser = state.userId === (user?.id ?? null);

    return {
        memberships: isCurrentUser ? state.memberships : [],
        hasAccess: isCurrentUser && state.memberships.length > 0,
        loading: authLoading ||
            (Boolean(user) && (!isCurrentUser || state.loading)),
        error: isCurrentUser ? state.error : null,
    };
}
