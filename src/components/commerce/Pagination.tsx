import { Button } from "@/components/ui/Button";
import { useProducts } from "@/contexts/products/useProducts";

export function Pagination() {
    const { currentPage, hasNextPage, isLoading, nextPage, previousPage } = useProducts();

    return (
        <nav aria-label="Paginación" className="flex items-center justify-center gap-4">
            <Button size="sm" disabled={currentPage === 1 || isLoading} onClick={previousPage}>
                Anterior
            </Button>
            <span>Página {currentPage}</span>
            <Button size="sm" disabled={!hasNextPage || isLoading} onClick={nextPage}>
                Siguiente
            </Button>
        </nav>
    );
}
