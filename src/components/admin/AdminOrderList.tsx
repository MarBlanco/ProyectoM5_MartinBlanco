import { useEffect, useState } from "react";

import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { LoadingState } from "@/components/feedback/LoadingState";
import { Title } from "@/components/ui/Title";
import { useOrders } from "@/contexts/orders/useOrders";
import { transitions } from "@/types/order.transitions";
import type { OrderStatus } from "@/types/order.types";
import { formatPrice } from "@/utils/formatPrice";
import { formatDate, statusLabels } from "@/utils/orderFormat";

const statuses = Object.keys(statusLabels) as OrderStatus[];

export function AdminOrderList() {
    const { adminOrders, error, watchAdminOrders, updateOrderStatus } = useOrders();
    const [filter, setFilter] = useState<OrderStatus | "">("");
    const [attempt, setAttempt] = useState(0);
    const [updateError, setUpdateError] = useState<string | null>(null);

    // Escucha en vivo; se corta al cambiar el filtro o salir de la pantalla.
    useEffect(() => watchAdminOrders(filter || undefined), [filter, attempt, watchAdminOrders]);

    const change = async (orderId: string, status: OrderStatus) => {
        setUpdateError(null);
        if (!(await updateOrderStatus(orderId, status))) {
            setUpdateError(`No se pudo cambiar el estado de la orden ${orderId}.`);
        }
    };

    const content = () => {
        if (error) return <ErrorState message={error} onRetry={() => setAttempt((n) => n + 1)} />;
        if (!adminOrders) return <LoadingState message="Cargando órdenes..." />;
        if (adminOrders.length === 0) return <EmptyState title="No hay órdenes." />;

        return (
            <ul className="divide-y divide-gray-200">
                {adminOrders.map((order) => (
                    <li key={order.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                        <div className="flex flex-col">
                            <span className="break-all">Orden {order.id}</span>
                            <span className="text-sm">{formatDate(order.createdAt)}</span>
                        </div>
                        <ul className="text-sm">
                            {order.items.map((item) => (
                                <li key={item.productId}>
                                    {item.quantity} × {item.name}
                                </li>
                            ))}
                        </ul>
                        <strong>{formatPrice(order.total)}</strong>
                        <select
                            aria-label={`Estado de la orden ${order.id}`}
                            value={order.status}
                            disabled={transitions[order.status].length === 0}
                            onChange={(event) => void change(order.id, event.target.value as OrderStatus)}
                        >
                            {[order.status, ...transitions[order.status]].map((status) => (
                                <option key={status} value={status}>
                                    {statusLabels[status]}
                                </option>
                            ))}
                        </select>
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <main className="flex flex-col gap-4">
            <Title>Órdenes</Title>

            <label className="flex items-center gap-2">
                Filtrar por estado
                <select value={filter} onChange={(event) => setFilter(event.target.value as OrderStatus | "")}>
                    <option value="">Todos</option>
                    {statuses.map((status) => (
                        <option key={status} value={status}>
                            {statusLabels[status]}
                        </option>
                    ))}
                </select>
            </label>

            {updateError && <p role="alert">{updateError}</p>}
            {content()}
        </main>
    );
}
