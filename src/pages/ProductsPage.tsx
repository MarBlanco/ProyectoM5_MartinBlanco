import { useEffect, useState } from "react";

import { ProductGrid } from "../components/commerce/ProductGrid";
import { LoadingState } from "../components/feedback/LoadingState";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { useCart } from "../contexts/cart/CartContext";
import { useProducts } from "../contexts/products/useProducts";
import { useDebounce } from "../hooks/useDebounce";

export function ProductsPage() {
    const { total, clearCart } = useCart();

    const {
        products,
        loading,
        loadingMore,
        error,
        hasMore,
        loadFirstPage,
        loadMore,
    } = useProducts();

    const [searchText, setSearchText] = useState("");
    const [selectedCategoryId, setSelectedCategoryId] = useState("");

    const debouncedSearchText = useDebounce(searchText, 400);

    const prefix = debouncedSearchText.trim().toLowerCase();
    const searchPrefix = prefix.length >= 2 ? prefix : undefined;

    useEffect(() => {
        void loadFirstPage({
            categoryId: selectedCategoryId || undefined,
            searchPrefix,
            pageSize: 20,
        });
    }, [selectedCategoryId, searchPrefix, loadFirstPage]);

    return (
        <main>
            <header>
                <h1>Henry E-commerce</h1>
                <p>Catálogo de productos</p>
            </header>

            <section>
                <h2>Tu carrito</h2>
                <p>Total de unidades: {total}</p>

                <button onClick={clearCart} disabled={total === 0}>
                    Vaciar carrito
                </button>
            </section>

            <section aria-label="Filtros del catálogo">
                <label htmlFor="product-search">
                    Buscar productos
                </label>

                <input
                    id="product-search"
                    type="search"
                    placeholder="Escribí al menos 2 caracteres..."
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                />

                <label htmlFor="category-filter">
                    Filtrar por categoría
                </label>

                <select
                    id="category-filter"
                    value={selectedCategoryId}
                    onChange={(event) => setSelectedCategoryId(event.target.value)}
                >
                    <option value="">Todas las categorías</option>
                    <option value="deportes">Deportes</option>
                    <option value="accesorios">Accesorios</option>
                    <option value="tecnologia">Tecnología</option>
                </select>
            </section>

            {loading ? (
                <LoadingState />
            ) : error ? (
                <ErrorState message={error} />
            ) : products.length === 0 ? (
                <EmptyState
                    title={
                        searchPrefix
                            ? `No hay resultados para "${searchPrefix}"`
                            : "No hay productos disponibles"
                    }
                    description="Probá modificando la búsqueda o el filtro de categoría."
                />
            ) : (
                <>
                    <ProductGrid />

                    {hasMore && (
                        <div>
                            <button
                                onClick={() => void loadMore()}
                                disabled={loadingMore}
                            >
                                {loadingMore
                                    ? "Cargando productos..."
                                    : "Cargar más"}
                            </button>
                        </div>
                    )}

                    {error && (
                        <p role="alert">{error}</p>
                    )}

                    <div aria-live="polite">
                        {loadingMore && "Cargando más productos..."}
                    </div>
                </>
            )}
        </main>
    );
}