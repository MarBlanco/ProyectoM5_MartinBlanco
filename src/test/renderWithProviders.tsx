import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";

import { AuthContext } from "@/contexts/auth/AuthContext";
import { CartContext } from "@/contexts/cart/CartContext";
import type { CartContextType } from "@/contexts/cart/CartContext.types";
import type { AuthUser } from "@/types/auth.types";

interface Options {
    route?: string;
    user?: AuthUser | null;
    cart?: Partial<CartContextType>;
}

// MemoryRouter y contextos con valores precargados: no salen a la red.
export function renderWithProviders(ui: ReactElement, { route = "/", user = null, cart }: Options = {}) {
    const auth = {
        user,
        loading: false,
        signup: vi.fn(),
        signin: vi.fn(),
        signout: vi.fn(),
        signinWithGoogle: vi.fn(),
    };
    const cartValue: CartContextType = {
        items: [],
        totalItems: 0,
        totalPrice: 0,
        addToCart: vi.fn(),
        decrementQuantity: vi.fn(),
        removeFromCart: vi.fn(),
        clearCart: vi.fn(),
        ...cart,
    };

    return {
        cart: cartValue,
        ...render(
            <MemoryRouter initialEntries={[route]}>
                <AuthContext.Provider value={auth}>
                    <CartContext.Provider value={cartValue}>{ui}</CartContext.Provider>
                </AuthContext.Provider>
            </MemoryRouter>
        ),
    };
}
