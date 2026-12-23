import type { User } from "@/types/User";

export interface AuthContextValue {
    user: User | null;
    // true hasta saber si hay sesión y cuál es su rol.
    loading: boolean;
    signUp: (name: string, email: string, password: string) => Promise<void>;
    signIn: (email: string, password: string) => Promise<void>;
    signInWithGoogle: () => Promise<void>;
    logout: () => Promise<void>;
}
