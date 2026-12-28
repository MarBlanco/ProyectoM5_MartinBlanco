import type { CartItem, CartItemRef } from "@/types/cartItem.types";

const keyFor = (owner: string) => `cart:${owner}`;

const isQuantity = (value: unknown) => Number.isInteger(value) && (value as number) > 0;

// Lo guardado puede estar roto o editado a mano: solo entran ítems válidos.
export function parseCartRefs(value: unknown): CartItemRef[] {
    if (!Array.isArray(value)) return [];

    return value.filter((item) => typeof item?.productId === "string" && isQuantity(item.quantity));
}

export const toCartRefs = (items: CartItem[]): CartItemRef[] =>
    items.map(({ product, quantity }) => ({ productId: product.id, quantity }));

export function readStoredCart(owner: string): CartItem[] {
    try {
        const value: unknown = JSON.parse(localStorage.getItem(keyFor(owner)) ?? "[]");

        if (!Array.isArray(value)) return [];

        return value.filter(
            (item) => typeof item?.product?.id === "string" && isQuantity(item.quantity)
        );
    } catch {
        return [];
    }
}

export function writeStoredCart(owner: string, items: CartItem[]) {
    try {
        localStorage.setItem(keyFor(owner), JSON.stringify(items));
    } catch (error) {
        console.error("No se pudo guardar el carrito en este navegador:", error);
    }
}

export function removeStoredCart(owner: string) {
    localStorage.removeItem(keyFor(owner));
}

// Al iniciar sesión se unen el carrito de visitante y el de la cuenta. En la nube solo van id y cantidad;
// precio y stock se vuelven a leer.
// Une dos carritos sin duplicar: ante el mismo producto queda la cantidad mayor.
export function mergeCartRefs(base: CartItemRef[], extra: CartItemRef[]): CartItemRef[] {
    const merged = new Map(base.map((item) => [item.productId, item]));

    for (const item of extra) {
        const current = merged.get(item.productId);

        if (!current || item.quantity > current.quantity) merged.set(item.productId, item);
    }

    return [...merged.values()];
}
