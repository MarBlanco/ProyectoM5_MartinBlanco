import { Link, NavLink, Outlet } from "react-router-dom";

import { useAuth } from "@/contexts/auth/useAuth";
import { useCart } from "@/contexts/cart/useCart";

export function Layout() {
    const { user, loading, logout } = useAuth();
    const { total } = useCart();

    return (
        <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col px-4">
            <header className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 py-3">
                <Link to="/" className="text-lg font-bold">
                    Patagonix Shop
                </Link>

                <nav aria-label="Principal" className="flex flex-wrap items-center gap-4">
                    <NavLink to="/products">Productos</NavLink>
                    <NavLink to="/cart">Carrito ({total})</NavLink>
                    {import.meta.env.DEV && (
                        <NavLink to="/playground">Playground</NavLink>
                    )}
                    {user && <NavLink to="/orders">Mis órdenes</NavLink>}
                    {user?.role === "admin" && <NavLink to="/admin">Panel</NavLink>}
                    {!loading &&
                        (user ? (
                            <>
                                <span>{user.displayName || user.email}</span>
                                <button type="button" onClick={() => void logout()}>
                                    Salir
                                </button>
                            </>
                        ) : (
                            <NavLink to="/signin">Ingresar</NavLink>
                        ))}
                </nav>
            </header>

            <div className="flex-1 py-4">
                <Outlet />
            </div>
        </div>
    );
}
