import { useEffect } from "react";
import { Link } from "react-router-dom";

import { ErrorState } from "@/components/feedback/ErrorState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { useOrders } from "@/contexts/orders/useOrders";
import { formatDate, statusLabels } from "@/utils/orderFormat";
import { formatPrice } from "@/utils/formatPrice";

export function OrdersPage() {
    const { orders, loading, error, loadOrders } = useOrders();

    useEffect(() => {
        void loadOrders();
    }, [loadOrders]);

    if (loading) return <LoadingState message="Cargando tus órdenes..." />;
    if (error) return <ErrorState message={error} onRetry={() => void loadOrders()} />;

    if (orders.length === 0) {
        return (
            <main className="flex flex-col items-start gap-3">
                <h1>Mis órdenes</h1>
                <p>Todavía no compraste nada.</p>
                <Link to="/products" className="underline">
                    Ver el catálogo
                </Link>
            </main>
        );
    }

    return (
        <main className="flex flex-col gap-4">
            <h1>Mis órdenes</h1>

            <ul className="divide-y divide-gray-200">
                {orders.map((order) => (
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
