import { createContext } from "react";
import type { Session, User } from "@supabase/supabase-js";

export type AuthContextValue = {
    session: Session | null;
    user: User | null;
    loading: boolean;
    isPasswordRecovery: boolean;
    signIn: (email: string, password: string) => Promise<void>;
    signOut: () => Promise<void>;
    completePasswordRecovery: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(
    undefined,
);
