import { useCallback, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";

import type { Product } from "@/types/product.types";
import { fetchLatestProducts } from "@/utils/latestProducts";
import { useAuth } from "../auth/useAuth";
import { FavoritesContext } from "./FavoritesContext";
import { favoritesReducer, initialState } from "./FavoritesReducer";

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const userId = user?.uid ?? null;
    const previousUserId = useRef(userId);

    const [state, dispatch] = useReducer(favoritesReducer, initialState);

    // Se guardan solo en memoria: al cerrar sesión se vacían.
    useEffect(() => {
        if (previousUserId.current && previousUserId.current !== userId) {
            dispatch({ type: "CLEAR_FAVORITES" });
        }
        previousUserId.current = userId;
    }, [userId]);

    // En un ref para que refreshFavorites no cambie cada vez que cambia la lista.
    const itemsRef = useRef(state.items);
    useEffect(() => {
        itemsRef.current = state.items;
    }, [state.items]);

    const refreshFavorites = useCallback(async () => {
        const ids = itemsRef.current.map((item) => item.id);
        if (ids.length === 0) return;

        dispatch({ type: "REFRESH_FAVORITES", payload: await fetchLatestProducts(ids) });
    }, []);

    const value = useMemo(
        () => ({
            items: state.items,
            addFavorite: (product: Product) => dispatch({ type: "ADD_FAVORITE", payload: product }),
            removeFavorite: (id: string) => dispatch({ type: "REMOVE_FAVORITE", payload: id }),
            clearFavorites: () => dispatch({ type: "CLEAR_FAVORITES" }),
            refreshFavorites,
        }),
        [state.items, refreshFavorites]
    );

    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
