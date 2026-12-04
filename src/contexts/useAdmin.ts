import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "./useAuth";

type AdminState = {
    userId: string | null;
    isAdmin: boolean;
    loading: boolean;
    error: string | null;
};

export function useAdmin() {
    const { user, loading: authLoading } = useAuth();

    const [state, setState] = useState<AdminState>({
        userId: null,
        isAdmin: false,
        loading: true,
        error: null,
    });

    useEffect(() => {
        if (authLoading || !user) return;

        const currentUser = user;
        let active = true;

        async function loadAdmin() {
            const { data, error } = await supabase.rpc("is_admin");

            if (!active) return;

            setState({
                userId: currentUser.id,
                isAdmin: !error && data === true,
                loading: false,
                error: error?.message ?? null,
            });
        }

        void loadAdmin();

        return () => {
            active = false;
        };
    }, [authLoading, user]);

    const refreshAdmin = useCallback(async () => {
        if (!user) return;

        const { data, error } = await supabase.rpc("is_admin");

        setState({
            userId: user.id,
            isAdmin: !error && data === true,
            loading: false,
            error: error?.message ?? null,
        });
    }, [user]);

    const isCurrentUser = state.userId === (user?.id ?? null);

    return {
        isAdmin: Boolean(user) && isCurrentUser && state.isAdmin,
        loading: authLoading ||
            (Boolean(user) && (!isCurrentUser || state.loading)),
        error: isCurrentUser ? state.error : null,
        refreshAdmin,
    };
}
