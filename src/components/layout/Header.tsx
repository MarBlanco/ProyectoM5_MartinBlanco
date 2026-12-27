import { Link, NavLink } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/contexts/auth/useAuth";
import { useCart } from "@/contexts/cart/useCart";
import { useFavorites } from "@/contexts/favorites/useFavorites";
import { useTheme } from "@/contexts/theme/useTheme";

import { CategoryMenu } from "./CategoryMenu";

// La sección actual se marca en el menú.
const linkClass = ({ isActive }: { isActive: boolean }) =>
    `py-1 hover:underline ${isActive ? "font-semibold underline" : ""}`;

export function Header() {
    const { user, loading, signout } = useAuth();
    const { totalItems } = useCart();
    const { items: favoriteItems } = useFavorites();
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-gray-50 py-4 dark:border-gray-700 dark:bg-gray-900">
            <Link
                to="/"
                className="bg-linear-to-r from-blue-700 to-cyan-500 bg-clip-text text-2xl font-black uppercase tracking-wide text-transparent transition-all duration-300 hover:scale-105 hover:tracking-widest dark:from-blue-400 dark:to-cyan-300"
            >
                Patagonix Shop
            </Link>

            <nav aria-label="Principal" className="flex flex-wrap items-center gap-4">
                <CategoryMenu />
                <NavLink to="/favorites" className={linkClass}>Favoritos ({favoriteItems.length})</NavLink>
                <NavLink to="/cart" aria-label={`Carrito (${totalItems})`} className={linkClass}>
                    Carrito{" "}
                    <span className="inline-flex min-w-6 justify-center rounded-full bg-blue-600 px-1.5 text-sm font-semibold text-white">
                        {totalItems}
                    </span>
                </NavLink>
                {import.meta.env.DEV && <NavLink to="/playground" className={linkClass}>Playground</NavLink>}
                {/* Ocultar enlaces no es seguridad: eso lo hacen las reglas. */}
                {user && <NavLink to="/orders" className={linkClass}>Mis órdenes</NavLink>}
                {user?.role === "admin" && <NavLink to="/admin" className={linkClass}>Panel</NavLink>}
                {!loading &&
                    (user ? (
                        <>
                            <span>{user.displayName || user.email}</span>
                            <Button color="info" size="sm" onClick={() => void signout()}>
                                Salir
                            </Button>
                        </>
                    ) : (
                        <NavLink to="/signin" className={linkClass}>Ingresar</NavLink>
                    ))}
                <Button color="info" size="sm" onClick={toggleTheme}>
                    {theme === "dark" ? "Modo claro" : "Modo oscuro"}
                </Button>
            </nav>
        </header>
    );
}
