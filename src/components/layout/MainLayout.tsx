import { Outlet } from "react-router-dom";

import { Header } from "./Header";

export function MainLayout() {
    return (
        <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col px-4">
            <Header />
            <div className="flex-1 py-4">
                <Outlet />
            </div>
        </div>
    );
}
