import { useCallback, useRef, useState, type ReactNode } from "react";

import { OrdersService } from "@/services/orders.service";
import type { CartItem } from "@/types/CartItem";
import { useAuth } from "../auth/useAuth";
import { OrdersContext } from "./OrdersContext";

export function OrdersProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [placing, setPlacing] = useState(false);

    // Los ref cambian al instante: un doble clic no llega a crear dos órdenes.
    const busyRef = useRef(false);
    // Se conserva si la compra falla, para reintentar sin duplicar.
    const attemptRef = useRef<{ userId: string; orderId: string } | null>(null);

    const userId = user?.uid;

    const placeOrder = useCallback(
        async (items: CartItem[]) => {
            if (busyRef.current || !userId || items.length === 0) return null;

            busyRef.current = true;
            setPlacing(true);

            if (attemptRef.current?.userId !== userId) {
                attemptRef.current = { userId, orderId: OrdersService.newOrderId() };
            }
            const { orderId } = attemptRef.current;

            try {
                await OrdersService.createOrder(orderId, userId, items);
                attemptRef.current = null;
                return orderId;
            } finally {
                busyRef.current = false;
                setPlacing(false);
            }
        },
        [userId]
    );

    return (
        <OrdersContext.Provider value={{ placing, placeOrder }}>
            {children}
        </OrdersContext.Provider>
    );
}
