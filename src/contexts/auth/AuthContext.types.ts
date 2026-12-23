import type { AuthUser } from "@/types/auth.types";

export interface AuthContextValue {
    user: AuthUser | null;
    // true hasta saber si hay sesión y cuál es su rol.
    loading: boolean;
    signup: (name: string, email: string, password: string) => Promise<void>;
    signin: (email: string, password: string) => Promise<void>;
    signinWithGoogle: () => Promise<void>;
    signout: () => Promise<void>;
}
