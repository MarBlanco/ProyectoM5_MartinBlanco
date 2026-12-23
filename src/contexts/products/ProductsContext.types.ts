import type { Product } from "../../types/Product";
import type { DocumentSnapshot } from "firebase/firestore";
import type { ProductQueryParams } from "../../services/products.service";

export interface ProductsContextType {
    products: Product[];
    loading: boolean;
    error: string | null;
    loadingMore: boolean;
    hasMore: boolean;
    lastDoc: DocumentSnapshot | null;
    loadFirstPage: (
        params?: Omit<ProductQueryParams, "cursor">
    ) => Promise<void>;
    loadMore: () => Promise<void>;
}