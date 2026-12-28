import { describe, expect, it } from "vitest";

import { cartReducer, initialState } from "@/contexts/cart/CartReducer";

import { makeCartItem, makeProduct } from "./fixtures";

const product = makeProduct(1, { stock: 2 });
const one = { items: [{ product, quantity: 1 }] };
const add = { type: "ADD_ITEM_TO_CART", payload: product } as const;

// Test unitario: el reducer es una función pura, se prueba con estado y acción, sin renderizar nada.
describe("cartReducer", () => {
    it("AC-20: agregar un repetido aumenta la cantidad sin mutar", () => {
        expect(cartReducer(one, add).items[0].quantity).toBe(2);
        expect(one.items[0].quantity).toBe(1);
    });

    it("AC-21: al bajar a 0 el ítem se elimina", () => {
        expect(cartReducer(one, { type: "DECREMENT_QUANTITY", payload: "p1" }).items).toEqual([]);
    });

    it("AC-22: no supera el stock ni agrega productos agotados", () => {
        const full = cartReducer(one, add);
        const soldOut = makeProduct(2, { stock: 0 });

        expect(cartReducer(full, add)).toBe(full);
        expect(cartReducer(initialState, { type: "ADD_ITEM_TO_CART", payload: soldOut })).toBe(initialState);
    });

    it("quita un ítem, vacía y conserva lo agregado mientras cargaba", () => {
        expect(cartReducer(one, { type: "REMOVE_ITEM_FROM_CART", payload: "p1" }).items).toEqual([]);
        expect(cartReducer(one, { type: "CLEAR_CART" }).items).toEqual([]);
        expect(cartReducer(one, { type: "LOAD_CART", payload: [makeCartItem(3)] }).items).toHaveLength(2);
    });
});
