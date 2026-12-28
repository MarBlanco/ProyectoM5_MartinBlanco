import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";

import { AuthContext } from "@/contexts/auth/AuthContext";
import { CartContext } from "@/contexts/cart/CartContext";
import type { CartContextType } from "@/contexts/cart/CartContext.types";
import { FavoritesContext } from "@/contexts/favorites/FavoritesContext";
import type { AuthUser } from "@/types/auth.types";

interface Options {
    route?: string;
    user?: AuthUser | null;
    cart?: Partial<CartContextType>;
}

// Wrapper de providers: entrega a cada test los contextos con los valores que necesita.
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
        isLoading: false,
        totalItems: 0,
        totalPrice: 0,
        addToCart: vi.fn(),
        decrementQuantity: vi.fn(),
        removeFromCart: vi.fn(),
        clearCart: vi.fn(),
        refreshCart: vi.fn(() => Promise.resolve()),
        ...cart,
    };

    const favorites = {
        items: [],
        addFavorite: vi.fn(),
        removeFavorite: vi.fn(),
        clearFavorites: vi.fn(),
        refreshFavorites: vi.fn(() => Promise.resolve()),
    };

    return {
        cart: cartValue,
        favorites,
        ...render(
            <MemoryRouter initialEntries={[route]}>
                <AuthContext.Provider value={auth}>
                    <FavoritesContext.Provider value={favorites}>
                        <CartContext.Provider value={cartValue}>{ui}</CartContext.Provider>
                    </FavoritesContext.Provider>
                </AuthContext.Provider>
            </MemoryRouter>
        ),
    };
}
