import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";

import { useDebounce } from "@/hooks/useDebounce";
import { listProducts } from "@/services/products.service";
import { ProductsContext } from "./ProductsContext";
import type { ProductsState } from "./ProductsContext.types";

// loadedKey: a qué consulta corresponde lo que se ve. Si no coincide, está cargando.
type State = Omit<ProductsState, "isLoading"> & { loadedKey: string };

const initialState: State = {
    products: [],
    currentPage: 1,
    pageCursors: [null],
    pageSize: 10,
    hasNextPage: false,
    error: null,
    searchText: "",
    categoryId: "",
    reload: false,
    loadedKey: "",
};

// Con menos de 2 caracteres no se busca.
const toPrefix = (text: string) => {
    const prefix = text.trim().toLowerCase();
    return prefix.length >= 2 ? prefix : "";
};

const firstPage = { currentPage: 1, pageCursors: [null], error: null };

export function ProductsProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<State>(initialState);
    const { categoryId, pageSize, currentPage, reload } = state;
    const cursor = state.pageCursors[currentPage - 1] ?? null;

    const prefix = toPrefix(useDebounce(state.searchText, 400));
    // Mientras el debounce no alcanza a lo escrito, no se consulta.
    const waiting = prefix !== toPrefix(state.searchText);
    const queryKey = [categoryId, prefix, pageSize, currentPage, reload].join("|");

    // Vuelve a consultar cuando cambian filtros o página. cancelled descarta respuestas viejas que
    // lleguen tarde (evita la condición de carrera).
    useEffect(() => {
        if (waiting) return;

        let cancelled = false;

        listProducts({ categoryId, searchPrefix: prefix, pageSize, cursor })
            .then((result) => {
                if (cancelled) return;

                setState((prev) => {
                    const pageCursors = [...prev.pageCursors];
                    pageCursors[currentPage] = result.lastDoc;

                    return {
                        ...prev,
                        products: result.items,
                        hasNextPage: result.hasNextPage,
                        pageCursors,
                        error: null,
                        loadedKey: queryKey,
                    };
                });
            })
            .catch((error: unknown) => {
                if (cancelled) return;

                console.error("Error al consultar productos:", error);
                setState((prev) => ({ ...prev, error: "Error al consultar productos.", loadedKey: queryKey }));
            });

        return () => {
            cancelled = true;
        };
    }, [waiting, categoryId, prefix, pageSize, currentPage, cursor, queryKey]);

    const setSearchText = useCallback(
        (searchText: string) => setState((prev) => ({ ...prev, ...firstPage, searchText })),
        []
    );
    const setCategoryId = useCallback(
        (categoryId: string) => setState((prev) => ({ ...prev, ...firstPage, categoryId })),
        []
    );
    const setPageSize = useCallback(
        (pageSize: number) => setState((prev) => ({ ...prev, ...firstPage, pageSize })),
        []
    );
    const nextPage = useCallback(
        () => setState((prev) => ({ ...prev, currentPage: prev.currentPage + 1 })),
        []
    );
    const previousPage = useCallback(
        () => setState((prev) => ({ ...prev, currentPage: Math.max(1, prev.currentPage - 1) })),
        []
    );
    const retryProducts = useCallback(
        () => setState((prev) => ({ ...prev, error: null, reload: !prev.reload })),
        []
    );
    const resetFilters = useCallback(
        () => setState((prev) => ({ ...prev, ...firstPage, searchText: "", categoryId: "" })),
        []
    );

    const isLoading = state.loadedKey !== queryKey;

    const value = useMemo(
        () => ({
            products: state.products,
            currentPage: state.currentPage,
            pageSize: state.pageSize,
            hasNextPage: state.hasNextPage,
            isLoading,
            error: state.error,
            searchText: state.searchText,
            categoryId: state.categoryId,
            setSearchText,
            setCategoryId,
            setPageSize,
            nextPage,
            previousPage,
            retryProducts,
            resetFilters,
        }),
        [state, isLoading, setSearchText, setCategoryId, setPageSize, nextPage, previousPage, retryProducts, resetFilters]
    );

    return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}
