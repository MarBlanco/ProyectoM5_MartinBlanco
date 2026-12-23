import type { CartItem } from "@/types/CartItem";

export interface CartContextType {
    items: CartItem[];
    total: number;
    addToCart: (productId: string, stock: number) => void;
    updateQuantity: (productId: string, quantity: number, stock: number) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
}
