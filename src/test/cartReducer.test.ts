import { describe, expect, it } from "vitest";

import { cartReducer, countUnits, type CartAction } from "@/contexts/cart/CartReducer";
import type { CartItem } from "@/types/CartItem";

const add: CartAction = { type: "add", productId: "p1", stock: 2, addedAt: 1 };
const one: CartItem[] = [{ productId: "p1", quantity: 1, addedAt: 1 }];

describe("cartReducer", () => {
    it("AC-20: agregar un repetido aumenta la cantidad sin mutar", () => {
        expect(cartReducer(one, add)).toEqual([{ ...one[0], quantity: 2 }]);
        expect(one[0].quantity).toBe(1);
    });

    it("AC-21: cantidad 0 elimina el ítem", () => {
        const action: CartAction = { type: "setQuantity", productId: "p1", quantity: 0, stock: 2 };

        expect(cartReducer(one, action)).toEqual([]);
    });

    it("AC-22: no supera el stock", () => {
        const full = cartReducer(one, add);
        const forced = cartReducer(one, { type: "setQuantity", productId: "p1", quantity: 9, stock: 2 });

        expect(cartReducer(full, add)).toBe(full);
        expect(countUnits(forced)).toBe(2);
    });

    it("no agrega un producto sin stock", () => {
        expect(cartReducer([], { ...add, stock: 0 })).toEqual([]);
    });

    it("ignora cantidades que no son enteras", () => {
        expect(cartReducer(one, { type: "setQuantity", productId: "p1", quantity: 1.5, stock: 2 })).toBe(one);
    });

    it("quita un ítem y vacía el carrito", () => {
        expect(cartReducer(one, { type: "remove", productId: "p1" })).toEqual([]);
        expect(cartReducer(one, { type: "clear" })).toEqual([]);
    });
});
