import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";

import {
    createOrderFromCart,
    getOrderById,
    getOrdersByUser,
    newOrderId,
    StockError,
    updateOrderStatusAdmin,
    watchOrdersAdmin,
} from "@/services/orders.service";
import type { CartItem } from "@/types/cartItem.types";
import type { Order, OrderItem, OrderStatus } from "@/types/order.types";
import { useAuth } from "../auth/useAuth";
import { OrdersContext } from "./OrdersContext";

interface State {
    // Dueño de los datos: al cambiar de sesión dejan de mostrarse.
    userId: string | null;
    userOrders: Order[] | null;
    currentOrder: Order | null;
    adminOrders: Order[] | null;
    loadedOrderId: string | null;
    error: string | null;
}

const initialState: State = {
    userId: null,
    userOrders: null,
    currentOrder: null,
    adminOrders: null,
    loadedOrderId: null,
    error: null,
};

const toOrderItem = ({ product, quantity }: CartItem): OrderItem => ({
    productId: product.id,
    name: product.name,
    price: product.price,
    imageUrl: product.imageUrl,
    categoryId: product.categoryId,
    quantity,
});

export function OrdersProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const userId = user?.uid ?? null;

    const [state, setState] = useState<State>(initialState);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // useRef y no useState: cambia al instante y sin renderizar, para que un doble clic no cree dos órdenes.
    // Los ref cambian al instante: un doble clic no llega a crear dos órdenes.
    const busyRef = useRef(false);
    // Se conserva si la compra falla, para reintentar sin duplicar.
    const attemptRef = useRef<{ userId: string; orderId: string } | null>(null);

    // Aplica cambios sobre los datos del usuario actual.
    const update = useCallback(
        (changes: Partial<State>) =>
            setState((prev) => ({
                ...(prev.userId === userId ? prev : initialState),
                ...changes,
                userId,
            })),
        [userId]
    );

    const loadUserOrders = useCallback(async () => {
        if (!userId) return;

        setIsLoading(true);
        update({ error: null });

        try {
            update({ userOrders: await getOrdersByUser(userId) });
        } catch (error) {
            console.error("Error al cargar las órdenes:", error);
            update({ userOrders: [], error: "No se pudieron cargar tus órdenes." });
        } finally {
            setIsLoading(false);
        }
    }, [userId, update]);

    const loadOrder = useCallback(
        async (orderId: string) => {
            setIsLoading(true);

            let order: Order | null = null;
            try {
                order = await getOrderById(orderId);
            } catch (error) {
                // Una orden ajena la rechazan las reglas: se muestra igual que una inexistente.
                console.error("Error al cargar la orden:", error);
            }

            update({ currentOrder: order, loadedOrderId: orderId });
            setIsLoading(false);
        },
        [update]
    );

    const createOrder = useCallback(
        async (items: CartItem[]) => {
            if (busyRef.current || !userId || items.length === 0) return null;

            busyRef.current = true;
            setIsSubmitting(true);
            update({ error: null });

            if (attemptRef.current?.userId !== userId) {
                attemptRef.current = { userId, orderId: newOrderId() };
            }

            try {
                const orderItems = items.map(toOrderItem);
                const orderId = await createOrderFromCart(
                    {
                        userId,
                        items: orderItems,
                        total: orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
                    },
                    attemptRef.current.orderId
                );
                attemptRef.current = null;
                return orderId;
            } catch (error) {
                console.error("Error al crear la orden:", error);
                update({
                    error:
                        error instanceof StockError
                            ? error.message
                            : "No se pudo completar la compra. Tu carrito sigue guardado.",
                });
                return null;
            } finally {
                busyRef.current = false;
                setIsSubmitting(false);
            }
        },
        [userId, update]
    );

    const clearCurrentOrder = useCallback(
        () => update({ currentOrder: null, loadedOrderId: null }),
        [update]
    );
    const clearOrders = useCallback(() => setState(initialState), []);
    const clearError = useCallback(() => update({ error: null }), [update]);

    const watchAdminOrders = useCallback(
        (status?: OrderStatus) => {
            update({ adminOrders: null, error: null });

            return watchOrdersAdmin(
                { status },
                (adminOrders) => update({ adminOrders, error: null }),
                (error) => {
                    console.error("Error al escuchar las órdenes:", error);
                    update({ adminOrders: [], error: "No se pudieron cargar las órdenes." });
                }
            );
        },
        [update]
    );

    // La lista no se toca acá: la escucha trae el cambio.
    const updateOrderStatus = useCallback(async (orderId: string, status: OrderStatus) => {
        try {
            await updateOrderStatusAdmin(orderId, status);
            return true;
        } catch (error) {
            console.error("Error al cambiar el estado:", error);
            return false;
        }
    }, []);

    const value = useMemo(() => {
        const mine = state.userId === userId ? state : initialState;

        return {
            userOrders: mine.userOrders,
            currentOrder: mine.currentOrder,
            adminOrders: mine.adminOrders,
            loadedOrderId: mine.loadedOrderId,
            isLoading,
            isSubmitting,
            error: mine.error,
            loadUserOrders,
            loadOrder,
            createOrder,
            clearCurrentOrder,
            clearOrders,
            clearError,
            watchAdminOrders,
            updateOrderStatus,
        };
    }, [state, userId, isLoading, isSubmitting, loadUserOrders, loadOrder, createOrder, clearCurrentOrder, clearOrders, clearError, watchAdminOrders, updateOrderStatus]);

    return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}
