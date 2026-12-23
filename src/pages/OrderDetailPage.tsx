import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { LoadingState } from "@/components/feedback/LoadingState";
import { OrdersService } from "@/services/orders.service";
import type { Order } from "@/types/Order";
import { formatDate, statusLabels } from "@/utils/orderFormat";
import { formatPrice } from "@/utils/formatPrice";

export function OrderDetailPage() {
    const { orderId = "" } = useParams();
    const [result, setResult] = useState<{ orderId: string; order: Order | null } | null>(null);

    useEffect(() => {
        let active = true;

        OrdersService.getOrder(orderId)
            .catch((error: unknown) => {
                // Una orden ajena la rechazan las reglas: se muestra igual que una inexistente.
                console.error("Error al cargar la orden:", error);
                return null;
            })
            .then((order) => {
                if (active) setResult({ orderId, order });
            });

        return () => {
            active = false;
        };
    }, [orderId]);

    if (result?.orderId !== orderId) return <LoadingState message="Cargando orden..." />;

    const { order } = result;

    if (!order) {
        return (
            <main className="flex flex-col items-start gap-3">
                <h1>Orden no encontrada</h1>
                <Link to="/orders" className="underline">
                    Volver a mis órdenes
                </Link>
            </main>
        );
    }

    return (
        <main className="flex flex-col items-start gap-4">
            <Link to="/orders" className="underline">
                Volver a mis órdenes
            </Link>
            <h1 className="break-all">Orden {order.id}</h1>
            <p>
                {formatDate(order.createdAt)} · {statusLabels[order.status]}
            </p>

            <ul className="w-full divide-y divide-gray-200">
                {order.items.map((item) => (
                    <li key={item.productId} className="flex justify-between gap-3 py-2">
                        <span>
                            {item.quantity} × {item.name} ({formatPrice(item.priceAtPurchase)} c/u)
                        </span>
                        <span>{formatPrice(item.priceAtPurchase * item.quantity)}</span>
                    </li>
                ))}
            </ul>

            <p className="text-xl font-bold">Total: {formatPrice(order.total)}</p>
        </main>
    );
}
