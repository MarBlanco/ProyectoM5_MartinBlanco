
import type { ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AuthProvider, useAuth } from "../auth/AuthContext";
import { CartProvider, useCart } from "./CartContext";

import type { User } from "../../types/User";

const testUser: User = {
    id: "u1",
    name: "Martin",
    email: "martin@email.com",
};

function wrapper({ children }: { children: ReactNode }) {
    return (
        <AuthProvider>
            <CartProvider>{children}</CartProvider>
        </AuthProvider>
    );
}

describe("Integración AuthContext + CartContext", () => {
    it("debe vaciar el carrito cuando el usuario cierra sesión", () => {
        const { result } = renderHook(
            () => ({
                auth: useAuth(),
                cart: useCart(),
            }),
            { wrapper }
        );

        // Iniciamos sesión.
        act(() => {
            result.current.auth.login(testUser);
        });

        // Agregamos un producto.
        act(() => {
            result.current.cart.addToCart("p1");
        });

        expect(result.current.cart.items).toHaveLength(1);

        // Cerramos sesión.
        act(() => {
            result.current.auth.logout();
        });

        // Comprobamos que el carrito quedó vacío.
        expect(result.current.cart.items).toHaveLength(0);
        expect(result.current.auth.isAuthenticated).toBe(false);
    });
});
