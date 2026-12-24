import { Button } from "@/components/ui/Button";
import { useProducts } from "@/contexts/products/useProducts";
import { categories } from "@/utils/categories";

// Solo captura eventos: la lógica vive en el provider.
export function ProductToolbar() {
    const {
        searchText,
        categoryId,
        pageSize,
        currentPage,
        hasNextPage,
        isLoading,
        setSearchText,
        setCategoryId,
        setPageSize,
        nextPage,
        previousPage,
        resetFilters,
    } = useProducts();

    return (
        <section aria-label="Filtros del catálogo" className="flex flex-wrap items-center gap-3">
            <div className="flex w-full flex-col gap-1 sm:w-auto sm:flex-row sm:items-center sm:gap-2">
                <label htmlFor="product-search">Buscar productos</label>
                <input
                    id="product-search"
                    type="search"
                    placeholder="Escribí al menos 2 caracteres..."
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                />
            </div>

            <div className="flex w-full flex-col gap-1 sm:w-auto sm:flex-row sm:items-center sm:gap-2">
                <label htmlFor="category-filter">Filtrar por categoría</label>
                <select id="category-filter" value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
                    <option value="">Todas las categorías</option>
                    {Object.entries(categories).map(([value, label]) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex w-full flex-col gap-1 sm:w-auto sm:flex-row sm:items-center sm:gap-2">
                <label htmlFor="page-size">Por página</label>
                <select id="page-size" value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))}>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                </select>
            </div>

            <Button color="info" size="sm" onClick={resetFilters}>
                Limpiar filtros
            </Button>

            <nav aria-label="Paginación" className="flex items-center gap-2">
                <Button size="sm" disabled={currentPage === 1 || isLoading} onClick={previousPage}>
                    Anterior
                </Button>
                <span>Página {currentPage}</span>
                <Button size="sm" disabled={!hasNextPage || isLoading} onClick={nextPage}>
                    Siguiente
                </Button>
            </nav>
        </section>
    );
}
