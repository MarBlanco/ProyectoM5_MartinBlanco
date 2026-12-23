import type { DocumentSnapshot } from "firebase/firestore";
import type { Product } from "@/types/product.types";

export type ProductsState = {
    products: Product[];
    currentPage: number;
    pageCursors: (DocumentSnapshot | null)[];
    pageSize: number;
    hasNextPage: boolean;
    isLoading: boolean;
    error: string | null;
    searchText: string;
    categoryId: string;
    reload: boolean;
};

export type ProductsContextType = Omit<ProductsState, "pageCursors" | "reload"> & {
    setSearchText: (searchText: string) => void;
    setCategoryId: (categoryId: string) => void;
    setPageSize: (pageSize: number) => void;
    nextPage: () => void;
    previousPage: () => void;
    retryProducts: () => void;
    resetFilters: () => void;
};
