import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/contexts/auth/AuthProvider";
import { useAuth } from "@/contexts/auth/useAuth";
import { CartProvider } from "@/contexts/cart/CartProvider";
import { useCart } from "@/contexts/cart/useCart";

import { customer, makeProduct } from "./fixtures";

vi.mock("@/config/firebase", () => ({ db: {}, auth: {} }));
vi.mock("@/services/cart.service", () => ({
    loadCart: () => Promise.resolve(null),
    saveCart: () => Promise.resolve(),
}));
vi.mock("@/services/auth.service", () => ({
    subscribeToAuth: () => () => {},
    signinService: () => Promise.resolve(customer),
    signoutService: () => Promise.resolve(),
}));

const wrapper = ({ children }: { children: ReactNode }) => (
    <AuthProvider>
        <CartProvider>{children}</CartProvider>
    </AuthProvider>
);

describe("useCart", () => {
    it("lanza un error fuera de CartProvider", () => {
        expect(() => renderHook(() => useCart())).toThrow("useCart debe utilizarse dentro de CartProvider");
    });

    it("AC-6: calcula totales y vacía el carrito al cerrar sesión", async () => {
        const { result } = renderHook(() => ({ auth: useAuth(), cart: useCart() }), { wrapper });

        await act(() => result.current.auth.signin("ana@mail.com", "secreto1"));
        act(() => result.current.cart.addToCart(makeProduct(1, { price: 0.1 })));
        act(() => result.current.cart.addToCart(makeProduct(2, { price: 0.2 })));

        expect(result.current.cart.totalItems).toBe(2);
        expect(result.current.cart.totalPrice).toBe(0.3);

        await act(() => result.current.auth.signout());

        expect(result.current.cart.items).toHaveLength(0);
    });
});
