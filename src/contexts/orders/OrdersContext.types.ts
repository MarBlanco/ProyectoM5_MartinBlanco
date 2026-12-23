import type { CartItem } from "@/types/CartItem";

export interface OrdersContextType {
    placing: boolean;
    /** Devuelve el id de la orden, o null si ya había una compra en curso. */
    placeOrder: (items: CartItem[]) => Promise<string | null>;
}
