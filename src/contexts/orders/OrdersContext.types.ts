import type { CartItem } from "@/types/cartItem.types";
import type { Order } from "@/types/order.types";

export interface OrdersContextType {
    // null: todavía no se cargaron.
    userOrders: Order[] | null;
    currentOrder: Order | null;
    // Id de la última orden pedida y ya respondida.
    loadedOrderId: string | null;
    isLoading: boolean;
    isSubmitting: boolean;
    error: string | null;
    loadUserOrders: () => Promise<void>;
    loadOrder: (orderId: string) => Promise<void>;
    /** Devuelve el id de la orden, o null si no se pudo crear. */
    createOrder: (items: CartItem[]) => Promise<string | null>;
    clearCurrentOrder: () => void;
    clearOrders: () => void;
    clearError: () => void;
}
