import { Navigate, Outlet, useLocation } from "react-router-dom";

import { LoadingState } from "@/components/feedback/LoadingState";
import { useAuth } from "@/contexts/auth/useAuth";

export function ProtectedAdminRoute() {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) return <LoadingState message="Verificando tu sesión..." />;

    if (!user) return <Navigate to="/signin" replace state={{ from: location.pathname }} />;

    if (user.role !== "admin") return <Navigate to="/" replace />;

    return <Outlet />;
}
