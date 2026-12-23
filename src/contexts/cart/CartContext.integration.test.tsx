
import type { ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AuthProvider } from "../auth/AuthProvider";
import { useAuth } from "../auth/useAuth";
import { CartProvider } from "./CartProvider";
import { useCart } from "./useCart";

import type { User } from "../../types/User";

const testUser: User = {
    uid: "u1",
    displayName: "Martin",
    email: "martin@email.com",
    role: "customer",
};

vi.mock("@/services/cart.service", () => ({
    CartService: { loadCart: () => Promise.resolve(null), saveCart: () => Promise.resolve() },
}));

vi.mock("@/services/auth.service", () => ({
    subscribeToAuth: () => () => {},
    signIn: () => Promise.resolve(testUser),
    signOutUser: () => Promise.resolve(),
}));

function wrapper({ children }: { children: ReactNode }) {
    return (
        <AuthProvider>
            <CartProvider>{children}</CartProvider>
        </AuthProvider>
    );
}

describe("Integración AuthContext + CartContext", () => {
    it("debe vaciar el carrito cuando el usuario cierra sesión", async () => {
        const { result } = renderHook(
            () => ({
                auth: useAuth(),
                cart: useCart(),
            }),
            { wrapper }
        );

        // Iniciamos sesión.
        await act(() => result.current.auth.signIn("martin@email.com", "secreto1"));

        // Agregamos un producto.
        act(() => {
            result.current.cart.addToCart("p1", 5);
        });

        expect(result.current.cart.items).toHaveLength(1);

        // Cerramos sesión.
        await act(() => result.current.auth.logout());

        // Comprobamos que el carrito quedó vacío.
        expect(result.current.cart.items).toHaveLength(0);
        expect(result.current.auth.user).toBeNull();
    });
});
