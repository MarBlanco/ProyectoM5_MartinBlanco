import { useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";

import type { Product } from "@/types/product.types";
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

    const value = useMemo(
        () => ({
            items: state.items,
            addFavorite: (product: Product) => dispatch({ type: "ADD_FAVORITE", payload: product }),
            removeFavorite: (id: string) => dispatch({ type: "REMOVE_FAVORITE", payload: id }),
            clearFavorites: () => dispatch({ type: "CLEAR_FAVORITES" }),
        }),
        [state.items]
    );

    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
