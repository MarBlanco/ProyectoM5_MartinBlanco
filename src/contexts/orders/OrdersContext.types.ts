import type { CartItem } from "@/types/CartItem";
import type { Order } from "@/types/Order";

export interface OrdersContextType {
    orders: Order[];
    loading: boolean;
    error: string | null;
    loadOrders: () => Promise<void>;
    placing: boolean;
    /** Devuelve el id de la orden, o null si ya había una compra en curso. */
    placeOrder: (items: CartItem[]) => Promise<string | null>;
}
