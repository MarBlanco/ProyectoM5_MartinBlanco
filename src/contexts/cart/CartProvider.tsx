import { useReducer, type ReactNode } from "react";

import type { CartItem } from "@/types/CartItem";
import { useAuth } from "../auth/useAuth";
import { CartContext } from "./CartContext";
import { cartReducer, countUnits, type CartAction } from "./CartReducer";

// Cada usuario (o el visitante) tiene su propio carrito.
function cartsReducer(
    carts: Record<string, CartItem[]>,
    { owner, action }: { owner: string; action: CartAction }
) {
    return { ...carts, [owner]: cartReducer(carts[owner] ?? [], action) };
}

export function CartProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const owner = user?.uid ?? "guest";

    const [carts, dispatch] = useReducer(cartsReducer, {});
    const items = carts[owner] ?? [];

    const send = (action: CartAction) => dispatch({ owner, action });

    return (
        <CartContext.Provider
            value={{
                items,
                total: countUnits(items),
                addToCart: (productId, stock) =>
                    send({ type: "add", productId, stock, addedAt: Date.now() }),
                updateQuantity: (productId, quantity, stock) =>
                    send({ type: "setQuantity", productId, quantity, stock }),
                removeFromCart: (productId) => send({ type: "remove", productId }),
                clearCart: () => send({ type: "clear" }),
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
