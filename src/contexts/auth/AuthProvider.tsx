import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import * as authService from "@/services/auth.service";
import type { User } from "@/types/User";

import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // Mientras hay un ingreso en curso, el resultado lo pone la acción y no el listener:
    // en un registro el listener avisa antes de que exista users/{uid}.
    const busy = useRef(false);
    // Descarta lecturas de perfil que quedaron viejas.
    const version = useRef(0);

    useEffect(() => {
        return authService.subscribeToAuth(async (firebaseUser) => {
            if (busy.current) return;

            const current = ++version.current;

            if (!firebaseUser) {
                setUser(null);
                setLoading(false);
                return;
            }

            setLoading(true);

            let profile: User;
            try {
                profile = await authService.readProfile(firebaseUser);
            } catch {
                // Si el rol no se puede leer, la sesión sigue pero sin permisos.
                profile = {
                    uid: firebaseUser.uid,
                    email: firebaseUser.email ?? "",
                    displayName: firebaseUser.displayName ?? "",
                    role: null,
                };
            }

            if (current !== version.current) return;

            setUser(profile);
            setLoading(false);
        });
    }, []);

    const runAccess = useCallback(async (access: () => Promise<User>) => {
        busy.current = true;
        version.current++;

        try {
            setUser(await access());
        } catch (error) {
            // Si falló después de autenticar, no dejamos una sesión a medias.
            await authService.signOutUser();
            throw error;
        } finally {
            busy.current = false;
            setLoading(false);
        }
    }, []);

    const value = useMemo(
        () => ({
            user,
            loading,
            signUp: (name: string, email: string, password: string) =>
                runAccess(() => authService.signUp(name, email, password)),
            signIn: (email: string, password: string) =>
                runAccess(() => authService.signIn(email, password)),
            signInWithGoogle: () => runAccess(authService.signInWithGoogle),
            logout: async () => {
                await authService.signOutUser();
                version.current++;
                setUser(null);
            },
        }),
        [user, loading, runAccess]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
