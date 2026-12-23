import { Link, NavLink, Outlet } from "react-router-dom";

export function Layout() {
    return (
        <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col px-4">
            <header className="flex items-center justify-between border-b border-gray-200 py-3">
                <Link to="/" className="text-lg font-bold">
                    Patagonix Shop
                </Link>

                <nav aria-label="Principal" className="flex gap-4">
                    <NavLink to="/products">Productos</NavLink>
                    {import.meta.env.DEV && (
                        <NavLink to="/playground">Playground</NavLink>
                    )}
                </nav>
            </header>

            <div className="flex-1 py-4">
                <Outlet />
            </div>
        </div>
    );
}
