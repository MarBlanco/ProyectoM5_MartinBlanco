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

// El icono muestra el modo al que se cambia: sol para ir a claro, luna para ir a oscuro.
const sunPath =
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4";
const moonPath = "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z";

export function Header() {
    const { user, loading, signout } = useAuth();
    const { totalItems } = useCart();
    const { items: favoriteItems } = useFavorites();
    const { theme, toggleTheme } = useTheme();
    const themeLabel = theme === "dark" ? "Modo claro" : "Modo oscuro";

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
                {/* Sin texto a la vista: aria-label lo dice al lector de pantalla y title al pasar el mouse. */}
                <Button color="info" size="sm" onClick={toggleTheme} aria-label={themeLabel}>
                    <span title={themeLabel} className="block">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="size-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d={theme === "dark" ? sunPath : moonPath} />
                        </svg>
                    </span>
                </Button>
            </nav>
        </header>
    );
}
