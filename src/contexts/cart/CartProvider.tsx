import { useEffect, useReducer, type ReactNode } from "react";

import { CartService } from "@/services/cart.service";
import type { CartItem } from "@/types/CartItem";
import {
    mergeCarts,
    readStoredCart,
    removeStoredCart,
    writeStoredCart,
} from "@/utils/cartStorage";
import { useAuth } from "../auth/useAuth";
import { CartContext } from "./CartContext";
import { cartReducer, countUnits, type CartAction } from "./CartReducer";

interface CartState {
    owner: string | null;
    items: CartItem[];
    ready: boolean;
    // false si la nube no respondió: así no se pisa con datos viejos.
    cloud: boolean;
}

type StateAction =
    | { type: "open"; owner: string }
    | { type: "hydrate"; owner: string; items: CartItem[]; cloud: boolean }
    | { type: "change"; action: CartAction };

function stateReducer(state: CartState, event: StateAction): CartState {
    switch (event.type) {
        case "open":
            if (state.owner === event.owner) return state;
            return { owner: event.owner, items: [], ready: false, cloud: false };
        case "hydrate":
            if (state.owner !== event.owner || state.ready) return state;
            // Se conserva lo agregado mientras se cargaba.
            return { ...state, items: mergeCarts(event.items, state.items), ready: true, cloud: event.cloud };
        case "change":
            return { ...state, items: cartReducer(state.items, event.action) };
    }
}

const initialState: CartState = { owner: null, items: [], ready: false, cloud: false };

export function CartProvider({ children }: { children: ReactNode }) {
    const { user, loading } = useAuth();
    const owner = loading ? null : (user?.uid ?? "guest");

    const [state, dispatch] = useReducer(stateReducer, initialState);
    // Los ítems de otro usuario no se muestran nunca.
    const items = state.owner === owner ? state.items : [];

    useEffect(() => {
        if (!owner) return;

        let active = true;
        dispatch({ type: "open", owner });

        if (owner === "guest") {
            dispatch({ type: "hydrate", owner, items: readStoredCart(owner), cloud: false });
            return;
        }

        const hydrate = (saved: CartItem[], cloud: boolean) => {
            if (!active) return;

            // Lo que armó como visitante pasa a su carrito.
            const merged = mergeCarts(saved, readStoredCart("guest"));
            removeStoredCart("guest");
            dispatch({ type: "hydrate", owner, items: merged, cloud });
        };

        CartService.loadCart(owner)
            .then((remote) => hydrate(remote ?? readStoredCart(owner), true))
            .catch((error: unknown) => {
                console.error("Error al cargar el carrito:", error);
                hydrate(readStoredCart(owner), false);
            });

        return () => {
            active = false;
        };
    }, [owner]);

    useEffect(() => {
        if (!state.ready || !state.owner || state.owner !== owner) return;

        writeStoredCart(state.owner, state.items);

        if (state.cloud) {
            CartService.saveCart(state.owner, state.items).catch((error: unknown) => {
                console.error("Error al guardar el carrito:", error);
            });
        }
    }, [state, owner]);

    const send = (action: CartAction) => dispatch({ type: "change", action });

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
