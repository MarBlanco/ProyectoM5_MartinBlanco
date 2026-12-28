import { useCallback, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";

import { loadCart, saveCart } from "@/services/cart.service";
import { getProductById } from "@/services/products.service";
import type { CartItem, CartItemRef } from "@/types/cartItem.types";
import type { Product } from "@/types/product.types";
import {
    mergeCartRefs,
    readStoredCart,
    removeStoredCart,
    toCartRefs,
    writeStoredCart,
} from "@/utils/cartStorage";
import { fetchLatestProducts } from "@/utils/latestProducts";
import { useAuth } from "../auth/useAuth";
import { CartContext } from "./CartContext";
import { cartReducer, initialState } from "./CartReducer";

// De quién es el carrito cargado y si se puede guardar en la nube.
interface Session {
    owner: string | null;
    ready: boolean;
    // false si la nube no respondió: así no se pisa con datos viejos.
    cloud: boolean;
}

// Trae precio y stock actuales. Los productos que ya no existen se descartan.
async function toCartItems(refs: CartItemRef[]): Promise<CartItem[]> {
    const items = await Promise.all(
        refs.map(async ({ productId, quantity }) => {
            const product = await getProductById(productId);
            return product ? { product, quantity } : null;
        })
    );

    return items.filter((item) => item !== null);
}

// Context + useReducer: comparte el carrito con toda la app sin pasar props (evita el prop drilling).
export function CartProvider({ children }: { children: ReactNode }) {
    const { user, loading } = useAuth();
    const owner = loading ? null : (user?.uid ?? "guest");

    const [state, dispatch] = useReducer(cartReducer, initialState);
    const [session, setSession] = useReducer((_: Session, next: Session) => next, {
        owner: null,
        ready: false,
        cloud: false,
    });

    useEffect(() => {
        if (!owner) return;

        let active = true;
        setSession({ owner, ready: false, cloud: false });
        dispatch({ type: "CLEAR_CART" });

        const finish = (items: CartItem[], cloud: boolean) => {
            if (!active) return;
            dispatch({ type: "LOAD_CART", payload: items });
            setSession({ owner, ready: true, cloud });
        };

        if (owner === "guest") {
            finish(readStoredCart(owner), false);
        } else {
            // Lo que armó como visitante pasa a su carrito.
            const guest = readStoredCart("guest");

            loadCart(owner)
                .then((remote) =>
                    toCartItems(
                        mergeCartRefs(remote ?? toCartRefs(readStoredCart(owner)), toCartRefs(guest))
                    )
                )
                .then((items) => {
                    if (active) removeStoredCart("guest");
                    finish(items, true);
                })
                .catch((error: unknown) => {
                    console.error("Error al cargar el carrito:", error);
                    finish(readStoredCart(owner), false);
                });
        }

        return () => {
            active = false;
        };
    }, [owner]);

    useEffect(() => {
        if (!session.ready || !session.owner || session.owner !== owner) return;

        writeStoredCart(session.owner, state.items);

        if (session.cloud) {
            saveCart(session.owner, state.items).catch((error: unknown) => {
                console.error("Error al guardar el carrito:", error);
            });
        }
    }, [state.items, session, owner]);

    // En un ref para que refreshCart no cambie cada vez que cambia el carrito.
    const itemsRef = useRef(state.items);
    useEffect(() => {
        itemsRef.current = state.items;
    }, [state.items]);

    const refreshCart = useCallback(async () => {
        const ids = itemsRef.current.map((item) => item.product.id);
        if (ids.length === 0) return;

        dispatch({ type: "REFRESH_CART", payload: await fetchLatestProducts(ids) });
    }, []);

    // useMemo evita crear un objeto nuevo en cada render, que volvería a renderizar a todos los consumidores.
    // Los totales no se guardan en el estado: se calculan desde los items (estado derivado).
    const value = useMemo(() => {
        // Los ítems de otro usuario no se muestran nunca.
        const items = session.owner === owner ? state.items : [];

        return {
            items,
            isLoading: !owner || session.owner !== owner || !session.ready,
            totalItems: items.reduce((total, item) => total + item.quantity, 0),
            totalPrice:
                Math.round(
                    items.reduce((total, item) => total + item.product.price * item.quantity, 0) * 100
                ) / 100,
            addToCart: (product: Product) => dispatch({ type: "ADD_ITEM_TO_CART", payload: product }),
            decrementQuantity: (id: string) => dispatch({ type: "DECREMENT_QUANTITY", payload: id }),
            removeFromCart: (id: string) => dispatch({ type: "REMOVE_ITEM_FROM_CART", payload: id }),
            clearCart: () => dispatch({ type: "CLEAR_CART" }),
            refreshCart,
        };
    }, [state.items, session, owner, refreshCart]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
