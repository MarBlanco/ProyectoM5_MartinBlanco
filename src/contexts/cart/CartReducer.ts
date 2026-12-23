import type { CartItem } from "@/types/CartItem";

export type CartAction =
    | { type: "add"; productId: string; stock: number; addedAt: number }
    | { type: "setQuantity"; productId: string; quantity: number; stock: number }
    | { type: "remove"; productId: string }
    | { type: "clear" };

// Función pura: recibe los ítems y una acción y devuelve ítems nuevos, sin mutar.
export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
    switch (action.type) {
        case "add": {
            const existing = items.find((item) => item.productId === action.productId);

            if ((existing?.quantity ?? 0) >= action.stock) return items;

            if (!existing) {
                return [...items, { productId: action.productId, quantity: 1, addedAt: action.addedAt }];
            }

            return items.map((item) =>
                item === existing ? { ...item, quantity: item.quantity + 1 } : item
            );
        }
        case "setQuantity": {
            if (!Number.isInteger(action.quantity)) return items;

            const quantity = Math.min(action.quantity, action.stock);

            if (quantity <= 0) {
                return items.filter((item) => item.productId !== action.productId);
            }

            return items.map((item) =>
                item.productId === action.productId ? { ...item, quantity } : item
            );
        }
        case "remove":
            return items.filter((item) => item.productId !== action.productId);
        case "clear":
            return [];
    }
}

export const countUnits = (items: CartItem[]) =>
    items.reduce((total, item) => total + item.quantity, 0);
