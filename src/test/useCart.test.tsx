import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/contexts/auth/AuthProvider";
import { useAuth } from "@/contexts/auth/useAuth";
import { CartProvider } from "@/contexts/cart/CartProvider";
import { useCart } from "@/contexts/cart/useCart";
import { getProductById } from "@/services/products.service";

import { customer, makeProduct } from "./fixtures";

// vi.mock reemplaza Firebase: los tests no salen a la red. renderHook prueba el hook sin una pantalla.
vi.mock("@/config/firebase", () => ({ db: {}, auth: {} }));
vi.mock("@/services/products.service", () => ({ getProductById: vi.fn() }));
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

    it("AC-55: actualiza precio y stock sin cambiar cantidades, y quita lo que no existe", async () => {
        const { result } = renderHook(() => ({ auth: useAuth(), cart: useCart() }), { wrapper });

        await act(() => result.current.auth.signin("ana@mail.com", "secreto1"));
        act(() => result.current.cart.addToCart(makeProduct(1, { stock: 5 })));
        act(() => result.current.cart.addToCart(makeProduct(1, { stock: 5 })));
        act(() => result.current.cart.addToCart(makeProduct(2)));

        vi.mocked(getProductById).mockImplementation(async (id) =>
            id === makeProduct(1).id ? makeProduct(1, { stock: 1, price: 50 }) : null
        );
        await act(() => result.current.cart.refreshCart());

        expect(result.current.cart.items).toHaveLength(1);
        expect(result.current.cart.items[0]).toMatchObject({ quantity: 2, product: { stock: 1, price: 50 } });
        expect(result.current.cart.totalPrice).toBe(100);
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
