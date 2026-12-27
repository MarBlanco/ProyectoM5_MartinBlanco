import type { FavoritesAction, FavoritesState } from "./FavoritesContext.types";

export const initialState: FavoritesState = { items: [] };

// Función pura: mismo estado y acción, mismo resultado. No muta.
export function favoritesReducer(state: FavoritesState, action: FavoritesAction): FavoritesState {
    switch (action.type) {
        case "ADD_FAVORITE":
            // Un producto es favorito una sola vez.
            if (state.items.some((item) => item.id === action.payload.id)) return state;

            return { ...state, items: [...state.items, action.payload] };
        case "REMOVE_FAVORITE":
            return { ...state, items: state.items.filter((item) => item.id !== action.payload) };
        case "REFRESH_FAVORITES":
            return {
                ...state,
                items: state.items.flatMap((item) => {
                    const product = action.payload.get(item.id);

                    if (product === null) return [];
                    return [product ?? item];
                }),
            };
        case "CLEAR_FAVORITES":
            return { ...state, items: [] };
        default:
            return state;
    }
}
