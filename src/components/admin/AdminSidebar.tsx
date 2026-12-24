import { Link, NavLink } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/contexts/auth/useAuth";

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded px-3 py-2 ${isActive ? "bg-gray-700 font-semibold" : "hover:bg-gray-800"}`;

export function AdminSidebar() {
    const { signout } = useAuth();

    return (
        <aside className="flex flex-col gap-2 bg-gray-900 p-4 text-white md:w-56">
            <p className="text-lg font-bold">Panel de administración</p>

            <nav aria-label="Administración" className="flex flex-wrap gap-2 md:flex-col">
                <NavLink to="/admin/products" className={linkClass}>
                    Productos
                </NavLink>
                <NavLink to="/admin/orders" className={linkClass}>
                    Órdenes
                </NavLink>
            </nav>

            <div className="flex flex-wrap items-center gap-3 md:mt-auto">
                <Link to="/" className="underline">
                    Volver a la tienda
                </Link>
                <Button color="info" size="sm" onClick={() => void signout()}>
                    Salir
                </Button>
            </div>
        </aside>
    );
}
