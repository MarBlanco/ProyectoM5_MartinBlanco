import type { Product } from "@/types/product.types";

export type FavoriteItem = Product;

export type FavoritesState = { items: FavoriteItem[] };

export type FavoritesAction =
    | { type: "ADD_FAVORITE"; payload: Product }
    | { type: "REMOVE_FAVORITE"; payload: string }
    | { type: "CLEAR_FAVORITES" };

export interface FavoritesContextType {
    items: FavoriteItem[];
    addFavorite: (product: Product) => void;
    removeFavorite: (id: string) => void;
    clearFavorites: () => void;
}
