import { Link, NavLink } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/contexts/auth/useAuth";
import { useCart } from "@/contexts/cart/useCart";

export function Header() {
    const { user, loading, signout } = useAuth();
    const { totalItems } = useCart();

    return (
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 py-3">
            <Link to="/" className="text-lg font-bold">
                Patagonix Shop
            </Link>

            <nav aria-label="Principal" className="flex flex-wrap items-center gap-4">
                <NavLink to="/products">Productos</NavLink>
                <NavLink to="/cart">Carrito ({totalItems})</NavLink>
                {import.meta.env.DEV && <NavLink to="/playground">Playground</NavLink>}
                {/* Ocultar enlaces no es seguridad: eso lo hacen las reglas. */}
                {user && <NavLink to="/orders">Mis órdenes</NavLink>}
                {user?.role === "admin" && <NavLink to="/admin">Panel</NavLink>}
                {!loading &&
                    (user ? (
                        <>
                            <span>{user.displayName || user.email}</span>
                            <Button color="info" size="sm" onClick={() => void signout()}>
                                Salir
                            </Button>
                        </>
                    ) : (
                        <NavLink to="/signin">Ingresar</NavLink>
                    ))}
            </nav>
        </header>
    );
}
