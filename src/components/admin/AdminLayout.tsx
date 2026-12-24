import { Outlet } from "react-router-dom";

import { AdminSidebar } from "./AdminSidebar";

export function AdminLayout() {
    return (
        <div className="flex min-h-svh flex-col md:flex-row">
            <AdminSidebar />
            <div className="min-w-0 flex-1 p-4">
                <Outlet />
            </div>
        </div>
    );
}
