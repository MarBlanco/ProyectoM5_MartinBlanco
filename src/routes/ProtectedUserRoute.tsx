import { Navigate, Outlet, useLocation } from "react-router-dom";

import { LoadingState } from "@/components/feedback/LoadingState";
import { useAuth } from "@/contexts/auth/useAuth";

// Guard de sesión: espera, redirige a /signin si no hay usuario, o muestra la ruta hija (Outlet).
export function ProtectedUserRoute() {
    const { user, loading } = useAuth();
    const location = useLocation();

    // Primero loading: antes de saber el rol no se redirige.
    if (loading) return <LoadingState message="Verificando tu sesión..." />;

    if (!user) return <Navigate to="/signin" replace state={{ from: location.pathname }} />;

    if (!user.role) return <Navigate to="/" replace />;

    return <Outlet />;
}
