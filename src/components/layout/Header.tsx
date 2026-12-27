import { Link, NavLink } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/contexts/auth/useAuth";
import { useCart } from "@/contexts/cart/useCart";
import { useFavorites } from "@/contexts/favorites/useFavorites";

import { CategoryMenu } from "./CategoryMenu";

// La sección actual se marca en el menú.
const linkClass = ({ isActive }: { isActive: boolean }) =>
    `py-1 hover:underline ${isActive ? "font-semibold underline" : ""}`;

export function Header() {
    const { user, loading, signout } = useAuth();
    const { totalItems } = useCart();
    const { items: favoriteItems } = useFavorites();

    return (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 py-3">
            <Link to="/" className="text-lg font-bold">
                Patagonix Shop
            </Link>

            <nav aria-label="Principal" className="flex flex-wrap items-center gap-4">
                <CategoryMenu />
                <NavLink to="/favorites" className={linkClass}>Favoritos ({favoriteItems.length})</NavLink>
                <NavLink to="/cart" className={linkClass}>Carrito ({totalItems})</NavLink>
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
            </nav>
        </header>
    );
}
