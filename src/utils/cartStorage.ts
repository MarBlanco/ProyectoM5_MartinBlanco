import type { CartItem } from "@/types/CartItem";

const keyFor = (owner: string) => `cart:${owner}`;

// Lo guardado puede estar roto o editado a mano: solo entran ítems válidos.
export function parseCartItems(value: unknown): CartItem[] {
    if (!Array.isArray(value)) return [];

    return value.filter(
        (item): item is CartItem =>
            typeof item?.productId === "string" &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            typeof item.addedAt === "number"
    );
}

export function readStoredCart(owner: string): CartItem[] {
    try {
        return parseCartItems(JSON.parse(localStorage.getItem(keyFor(owner)) ?? "[]"));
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

// Une dos carritos sin duplicar: ante el mismo producto queda la cantidad mayor.
export function mergeCarts(base: CartItem[], extra: CartItem[]): CartItem[] {
    const merged = new Map(base.map((item) => [item.productId, item]));

    for (const item of extra) {
        const current = merged.get(item.productId);

        if (!current || item.quantity > current.quantity) merged.set(item.productId, item);
    }

    return [...merged.values()];
}
