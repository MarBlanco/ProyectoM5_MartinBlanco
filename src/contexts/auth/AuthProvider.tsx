import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import * as authService from "@/services/auth.service";
import type { AuthUser } from "@/types/auth.types";

import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    // loading empieza en true: hasta que Firebase responde no se sabe si hay sesión ni qué rol tiene.
    // Las rutas protegidas lo esperan para no redirigir antes de tiempo.
    const [loading, setLoading] = useState(true);

    // Mientras hay un ingreso en curso, el resultado lo pone la acción y no el listener:
    // en un registro el listener avisa antes de que exista users/{uid}.
    const busy = useRef(false);
    // Descarta lecturas de perfil que quedaron viejas.
    const version = useRef(0);

    useEffect(() => {
        // Escucha los cambios de sesión de Firebase (también al recargar la página) y busca el rol en Firestore.
        // Devolver la suscripción hace que useEffect la corte al desmontar.
        return authService.subscribeToAuth(async (firebaseUser) => {
            if (busy.current) return;

            const current = ++version.current;

            if (!firebaseUser) {
                setUser(null);
                setLoading(false);
                return;
            }

            setLoading(true);

            let profile: AuthUser;
            try {
                profile = await authService.getUserProfile(firebaseUser);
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

    const runAccess = useCallback(async (access: () => Promise<AuthUser>) => {
        busy.current = true;
        version.current++;

        try {
            setUser(await access());
        } catch (error) {
            // Si falló después de autenticar, no dejamos una sesión a medias.
            await authService.signoutService();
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
            signup: (name: string, email: string, password: string) =>
                runAccess(() => authService.signupService(name, email, password)),
            signin: (email: string, password: string) =>
                runAccess(() => authService.signinService(email, password)),
            signinWithGoogle: () => runAccess(authService.signinWithGoogleService),
            signout: async () => {
                await authService.signoutService();
                version.current++;
                setUser(null);
            },
        }),
        [user, loading, runAccess]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
