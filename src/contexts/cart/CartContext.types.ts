import type { CartItem } from "@/types/cartItem.types";
import type { Product } from "@/types/product.types";
import type { LatestProducts } from "@/utils/latestProducts";

export type CartState = { items: CartItem[] };

export type CartAction =
    | { type: "ADD_ITEM_TO_CART"; payload: Product }
    | { type: "DECREMENT_QUANTITY"; payload: string }
    | { type: "REMOVE_ITEM_FROM_CART"; payload: string }
    | { type: "LOAD_CART"; payload: CartItem[] }
    | { type: "REFRESH_CART"; payload: LatestProducts }
    | { type: "CLEAR_CART" };

export interface CartContextType {
    // Estado
    items: CartItem[];
    // true mientras se busca el carrito guardado: todavía no se sabe si está vacío.
    isLoading: boolean;
    // Estados derivados
    totalItems: number;
    totalPrice: number;
    // Acciones
    addToCart: (product: Product) => void;
    decrementQuantity: (id: string) => void;
    removeFromCart: (id: string) => void;
    clearCart: () => void;
    // Vuelve a leer precio y stock.
    refreshCart: () => Promise<void>;
}
