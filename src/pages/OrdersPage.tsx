import { useEffect } from "react";
import { Link } from "react-router-dom";

import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { Title } from "@/components/ui/Title";
import { useAuth } from "@/contexts/auth/useAuth";
import { useOrders } from "@/contexts/orders/useOrders";
import { formatPrice } from "@/utils/formatPrice";
import { formatDate, statusLabels } from "@/utils/orderFormat";

export function OrdersPage() {
    const { user } = useAuth();
    const { userOrders, error, loadUserOrders } = useOrders();

    useEffect(() => {
        void loadUserOrders();
    }, [user, loadUserOrders]);

    if (error) return <ErrorState message={error} onRetry={() => void loadUserOrders()} />;
    if (!userOrders) return <LoadingState message="Cargando tus órdenes..." />;

    if (userOrders.length === 0) {
        return (
            <EmptyState title="Todavía no compraste nada.">
                <Link to="/products" className="underline">
                    Ver el catálogo
                </Link>
            </EmptyState>
        );
    }

    return (
        <main className="flex flex-col gap-4">
            <Title>Mis órdenes</Title>

            <ul className="divide-y divide-gray-200">
                {userOrders.map((order) => (
                    <li key={order.id} className="flex flex-wrap justify-between gap-2 py-3">
                        <Link to={`/orders/${order.id}`} className="break-all underline">
                            Orden {order.id}
                        </Link>
                        <span>{formatDate(order.createdAt)}</span>
                        <span>{statusLabels[order.status]}</span>
                        <strong>{formatPrice(order.total)}</strong>
                    </li>
                ))}
            </ul>
        </main>
    );
}
