import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import { LoadingState } from "@/components/feedback/LoadingState";

import { AdminSidebar } from "./AdminSidebar";

export function AdminLayout() {
    return (
        <div className="flex min-h-svh flex-col md:flex-row">
            <AdminSidebar />
            <div className="min-w-0 flex-1 p-4">
                <Suspense fallback={<LoadingState message="Cargando página..." />}>
                    <Outlet />
                </Suspense>
            </div>
        </div>
    );
}
