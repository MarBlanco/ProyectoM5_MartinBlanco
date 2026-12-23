import { useCallback, useRef, useState, type ReactNode } from "react";
import type { DocumentSnapshot } from "firebase/firestore";

import type { Product } from "../../types/Product";
import {
    ProductsService,
    type ProductQueryParams,
} from "../../services/products.service";
import { ProductsContext } from "./ProductsContext";

interface ProductsProviderProps {
    children: ReactNode;
}

export function ProductsProvider({ children }: ProductsProviderProps) {
    const [products, setProducts] = useState<Product[]>([]);
    // Empieza en true para no mostrar "sin productos" antes de la primera carga.
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [lastDoc, setLastDoc] = useState<DocumentSnapshot | null>(null);
    const [hasMore, setHasMore] = useState(false);
    const [currentParams, setCurrentParams] = useState<ProductQueryParams>({
        pageSize: 20,
    });

    // Identifica la petición vigente: descarta respuestas de peticiones viejas.
    const requestIdRef = useRef(0);

    const loadFirstPage = useCallback(
        async (params: Omit<ProductQueryParams, "cursor"> = { pageSize: 20 }) => {
            const requestId = ++requestIdRef.current;

            setLoading(true);
            setLoadingMore(false);
            setError(null);
            setProducts([]);
            setLastDoc(null);
            setHasMore(false);
            setCurrentParams(params);

            try {
                const result = await ProductsService.listProducts(params);

                if (requestId !== requestIdRef.current) return;

                setProducts(result.items);
                setLastDoc(result.lastDoc);
                setHasMore(result.items.length === params.pageSize);
            } catch (error) {
                if (requestId !== requestIdRef.current) return;
                console.error("Error al cargar productos:", error);
                setError("No se pudieron cargar los productos.");
            } finally {
                if (requestId === requestIdRef.current) setLoading(false);
            }
        },
        []
    );

    const loadMore = useCallback(async () => {
        if (loadingMore || loading || !hasMore || !lastDoc) return;

        const requestId = requestIdRef.current;

        setLoadingMore(true);
        setError(null);

        try {
            const result = await ProductsService.listProducts({
                ...currentParams,
                cursor: lastDoc,
            });

            if (requestId !== requestIdRef.current) return;

            setProducts((previous) => {
                const combined = [...previous, ...result.items];

                return combined.filter(
                    (product, index, array) =>
                        array.findIndex((item) => item.id === product.id) === index
                );
            });

            setLastDoc(result.lastDoc);
            setHasMore(result.items.length === currentParams.pageSize);
        } catch (error) {
            if (requestId !== requestIdRef.current) return;
            console.error("Error al cargar más productos:", error);
            setError("No se pudieron cargar más productos.");
        } finally {
            if (requestId === requestIdRef.current) setLoadingMore(false);
        }
    }, [loadingMore, loading, hasMore, lastDoc, currentParams]);

    return (
        <ProductsContext.Provider
            value={{
                products,
                loading,
                error,
                loadingMore,
                hasMore,
                lastDoc,
                loadFirstPage,
                loadMore,
            }}
        >
            {children}
        </ProductsContext.Provider>
    );
}