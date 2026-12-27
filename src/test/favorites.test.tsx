import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { AuthProvider } from "@/contexts/auth/AuthProvider";
import { useAuth } from "@/contexts/auth/useAuth";
import { FavoritesProvider } from "@/contexts/favorites/FavoritesProvider";
import { favoritesReducer, initialState } from "@/contexts/favorites/FavoritesReducer";
import { useFavorites } from "@/contexts/favorites/useFavorites";
import { FavoritesPage } from "@/pages/FavoritesPage";

import { customer, makeProduct } from "./fixtures";

vi.mock("@/config/firebase", () => ({ db: {}, auth: {} }));
vi.mock("@/services/products.service", () => ({ getProductById: vi.fn() }));
vi.mock("@/contexts/cart/useCart", () => ({ useCart: () => ({ items: [], addToCart: vi.fn() }) }));
vi.mock("@/services/auth.service", () => ({
    subscribeToAuth: () => () => {},
    signinService: () => Promise.resolve(customer),
    signoutService: () => Promise.resolve(),
}));

const wrapper = ({ children }: { children: ReactNode }) => (
    <AuthProvider>
        <FavoritesProvider>{children}</FavoritesProvider>
    </AuthProvider>
);

describe("favoritesReducer", () => {
    const product = makeProduct(1);
    const withOne = favoritesReducer(initialState, { type: "ADD_FAVORITE", payload: product });

    it("agrega sin duplicar", () => {
        expect(withOne.items).toEqual([product]);
        expect(favoritesReducer(withOne, { type: "ADD_FAVORITE", payload: product })).toBe(withOne);
    });

    it("quita y vacía sin mutar", () => {
        expect(favoritesReducer(withOne, { type: "REMOVE_FAVORITE", payload: product.id }).items).toEqual([]);
        expect(favoritesReducer(withOne, { type: "CLEAR_FAVORITES" }).items).toEqual([]);
        expect(withOne.items).toHaveLength(1);
    });
});

describe("useFavorites", () => {
    it("lanza un error fuera de FavoritesProvider", () => {
        expect(() => renderHook(() => useFavorites())).toThrow(
            "useFavorites debe utilizarse dentro de FavoritesProvider"
        );
    });

    it("se vacía al cerrar sesión", async () => {
        const { result } = renderHook(() => ({ auth: useAuth(), favorites: useFavorites() }), { wrapper });

        await act(() => result.current.auth.signin("ana@mail.com", "secreto1"));
        act(() => result.current.favorites.addFavorite(makeProduct(1)));
        expect(result.current.favorites.items).toHaveLength(1);

        await act(() => result.current.auth.signout());

        expect(result.current.favorites.items).toHaveLength(0);
    });
});

describe("favoritesReducer: actualizar", () => {
    it("AC-55: reemplaza los datos y quita lo que no existe", () => {
        const state = { items: [makeProduct(1), makeProduct(2), makeProduct(3)] };
        const next = favoritesReducer(state, {
            type: "REFRESH_FAVORITES",
            payload: new Map([
                [state.items[0].id, makeProduct(1, { stock: 1 })],
                [state.items[1].id, null],
            ]),
        });

        expect(next.items).toHaveLength(2);
        expect(next.items[0].stock).toBe(1);
        expect(next.items[1]).toBe(state.items[2]);
    });
});

describe("FavoritesPage", () => {
    function Page() {
        const { addFavorite } = useFavorites();

        return (
            <>
                <button onClick={() => addFavorite(makeProduct(1))}>sembrar</button>
                <FavoritesPage />
            </>
        );
    }

    it("AC-53: muestra el vacío, lista los favoritos y los vacía", () => {
        render(
            <MemoryRouter>
                <Page />
            </MemoryRouter>,
            { wrapper }
        );

        expect(screen.getByText("No tenés favoritos.")).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "sembrar" }));
        expect(screen.getByRole("link", { name: makeProduct(1).name })).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Vaciar favoritos" }));
        expect(screen.getByText("No tenés favoritos.")).toBeInTheDocument();
    });
});
