import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import { EmptyState } from "@/components/feedback/EmptyState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { Title } from "@/components/ui/Title";
import { useOrders } from "@/contexts/orders/useOrders";
import { formatPrice } from "@/utils/formatPrice";
import { formatDate, statusLabels } from "@/utils/orderFormat";

export function OrderDetailPage() {
    const { orderId = "" } = useParams();
    const { currentOrder, loadedOrderId, loadOrder, clearCurrentOrder } = useOrders();

    useEffect(() => {
        void loadOrder(orderId);
    }, [orderId, loadOrder]);

    useEffect(() => clearCurrentOrder, [clearCurrentOrder]);

    if (loadedOrderId !== orderId) return <LoadingState message="Cargando orden..." />;

    const order = currentOrder;

    if (!order) {
        return (
            <EmptyState title="Orden no encontrada">
                <Link to="/orders" className="underline">
                    Volver a mis órdenes
                </Link>
            </EmptyState>
        );
    }

    return (
        <main className="flex flex-col items-start gap-4">
            <Link to="/orders" className="underline">
                Volver a mis órdenes
            </Link>
            <Title>Orden {order.id}</Title>
            <p>
                {formatDate(order.createdAt)} · {statusLabels[order.status]}
            </p>

            <ul className="w-full divide-y divide-gray-200">
                {order.items.map((item) => (
                    <li key={item.productId} className="flex justify-between gap-3 py-2">
                        <span>
                            {item.quantity} × {item.name} ({formatPrice(item.price)} c/u)
                        </span>
                        <span>{formatPrice(item.price * item.quantity)}</span>
                    </li>
                ))}
            </ul>

            <p className="text-xl font-bold">Total: {formatPrice(order.total)}</p>
        </main>
    );
}
